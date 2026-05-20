import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as admin from 'firebase-admin';
import { DeviceService } from '../../devices/device.service';
import { NotificationPayload } from '../../types/notification.interface';

@Injectable()
export class PushService implements OnModuleInit {
  private readonly logger = new Logger(PushService.name);
  private app: admin.app.App;

  constructor(
    private config: ConfigService,
    private deviceService: DeviceService,
  ) {}

  onModuleInit() {
    // Initialize Firebase Admin once
    if (!admin.apps.length) {
      this.app = admin.initializeApp({
        credential: admin.credential.cert({
          projectId: this.config.get('FIREBASE_PROJECT_ID'),
          clientEmail: this.config.get('FIREBASE_CLIENT_EMAIL'),
          // Replace \n in env var
          privateKey: this.config
            .get('FIREBASE_PRIVATE_KEY')
            ?.replace(/\\n/g, '\n'),
        }),
      });
    } else {
      this.app = admin.apps[0]!;
    }
    this.logger.log('Firebase Admin initialized');
  }

  // ─── SINGLE USER ────────────────────────────────────────────────────────────
  async sendToUser(
    userId: string,
    payload: NotificationPayload,
  ): Promise<void> {
    const tokens = await this.deviceService.getActiveTokens(userId);
    if (!tokens.length) {
      this.logger.debug(`No active devices for user ${userId}`);
      return;
    }
    await this.sendToTokens(tokens, payload);
  }

  // ─── BATCH (multiple specific users) ────────────────────────────────────────
  async sendBatch(
    userIds: string[],
    payload: NotificationPayload,
  ): Promise<void> {
    const tokenMap = await this.deviceService.getTokensForUsers(userIds);
    const allTokens: string[] = [];
    for (const tokens of tokenMap.values()) {
      allTokens.push(...tokens);
    }
    if (!allTokens.length) return;

    // FCM allows max 500 tokens per multicast
    await this.sendInChunks(allTokens, payload);
  }

  // ─── BROADCAST (all users) ──────────────────────────────────────────────────
  async broadcast(
    payload: NotificationPayload,
    filter?: { platform?: 'ANDROID' | 'IOS' | 'WEB' },
  ): Promise<void> {
    const tokens = await this.deviceService.getAllActiveTokens(
      filter?.platform,
    );
    if (!tokens.length) return;
    this.logger.log(`Broadcasting to ${tokens.length} devices`);
    await this.sendInChunks(tokens, payload);
  }

  // ─── INTERNAL HELPERS ───────────────────────────────────────────────────────

  private async sendInChunks(tokens: string[], payload: NotificationPayload) {
    const CHUNK_SIZE = 500; // FCM limit
    for (let i = 0; i < tokens.length; i += CHUNK_SIZE) {
      const chunk = tokens.slice(i, i + CHUNK_SIZE);
      await this.sendToTokens(chunk, payload);
    }
  }

  private async sendToTokens(tokens: string[], payload: NotificationPayload) {
    const message: admin.messaging.MulticastMessage = {
      tokens,
      notification: {
        title: payload.title,
        body: payload.message,
      },
      data: {
        type: payload.type,
        entity: payload.entity,
        entityId: payload.entityId ?? '',
        action: payload.action,
        metadata: payload.metadata ? JSON.stringify(payload.metadata) : '{}',
        notificationId: payload.eventId ?? '',
      },
      android: {
        priority: 'high',
        notification: {
          sound: 'default',
          clickAction: 'FLUTTER_NOTIFICATION_CLICK',
        },
      },
      apns: {
        payload: {
          aps: {
            sound: 'default',
            badge: 1,
          },
        },
      },
    };

    try {
      const response = await admin.messaging().sendEachForMulticast(message);

      this.logger.log(
        `Push sent: ${response.successCount} success, ${response.failureCount} failed`,
      );

      // Handle failed tokens — deactivate invalid ones
      if (response.failureCount > 0) {
        const failedTokens: string[] = [];
        response.responses.forEach((resp, idx) => {
          if (!resp.success) {
            const code = resp.error?.code;
            this.logger.warn(`FCM error for token[${idx}]: ${code}`);
            if (
              code === 'messaging/invalid-registration-token' ||
              code === 'messaging/registration-token-not-registered'
            ) {
              failedTokens.push(tokens[idx]);
            }
          }
        });

        // Deactivate invalid tokens in background
        for (const token of failedTokens) {
          this.deviceService.deactivateToken(token).catch((err) => {
            this.logger.warn(
              `Failed to deactivate token: ${token}`,
              err.message,
            );
          });
        }
      }
    } catch (err) {
      this.logger.error('FCM multicast failed', err.stack);
      throw err;
    }
  }
}
