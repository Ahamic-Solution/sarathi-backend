import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { PushService } from './channels/push/push.service';
import { SocketService } from './channels/socket/socket.service';

@Injectable()
export class NotificationService {
  constructor(
    private prisma: PrismaService,
    private socketService: SocketService,
    private pushService: PushService,
  ) {}

  async send(notification: any) {
    // 1. Save to DB
    await this.prisma.notification.create({
      data: notification,
    });

    // 2. Check online
    const isOnline = this.socketService.isUserOnline(notification.userId);

    if (isOnline) {
      await this.socketService.sendToUser(notification.userId, notification);
    } else {
      await this.pushService.sendPush(notification);
    }
  }
}
