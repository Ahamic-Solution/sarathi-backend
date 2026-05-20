import { Injectable, Logger } from '@nestjs/common';
import { DevicePlatform } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';

export interface RegisterDeviceDto {
  userId: string;
  fcmToken: string;
  platform: DevicePlatform;
  deviceName?: string;
  appVersion?: string;
}

@Injectable()
export class DeviceService {
  private readonly logger = new Logger(DeviceService.name);

  constructor(private prisma: PrismaService) {}

  // Called from your auth/profile controller on every app launch
  async registerOrUpdate(dto: RegisterDeviceDto) {
    return this.prisma.device.upsert({
      where: { fcmToken: dto.fcmToken },
      update: {
        isActive: true,
        lastSeenAt: new Date(),
        appVersion: dto.appVersion,
        deviceName: dto.deviceName,
      },
      create: {
        userId: dto.userId,
        fcmToken: dto.fcmToken,
        platform: dto.platform,
        deviceName: dto.deviceName,
        appVersion: dto.appVersion,
      },
    });
  }

  // Get all active FCM tokens for a user (they may have multiple devices)
  async getActiveTokens(userId: string): Promise<string[]> {
    const devices = await this.prisma.device.findMany({
      where: { userId, isActive: true },
      select: { fcmToken: true },
    });
    return devices.map((d) => d.fcmToken);
  }

  // Get tokens for many users at once (for batch push)
  async getTokensForUsers(userIds: string[]): Promise<Map<string, string[]>> {
    const devices = await this.prisma.device.findMany({
      where: { userId: { in: userIds }, isActive: true },
      select: { userId: true, fcmToken: true },
    });

    const map = new Map<string, string[]>();
    for (const d of devices) {
      if (!map.has(d.userId)) map.set(d.userId, []);
      map.get(d.userId)!.push(d.fcmToken);
    }
    return map;
  }

  // Get ALL active tokens (for broadcast)
  async getAllActiveTokens(
    platform?: 'ANDROID' | 'IOS' | 'WEB',
  ): Promise<string[]> {
    const devices = await this.prisma.device.findMany({
      where: {
        isActive: true,
        ...(platform ? { platform } : {}),
      },
      select: { fcmToken: true },
    });
    return devices.map((d) => d.fcmToken);
  }

  // Deactivate a token (called when FCM returns invalid-token error)
  async deactivateToken(fcmToken: string) {
    await this.prisma.device.updateMany({
      where: { fcmToken },
      data: { isActive: false },
    });
  }

  // Called on logout
  async removeDevice(userId: string, fcmToken: string) {
    await this.prisma.device.updateMany({
      where: { userId, fcmToken },
      data: { isActive: false },
    });
  }
}
