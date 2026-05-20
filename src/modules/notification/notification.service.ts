// notification.service.ts

import { Injectable, Logger, NotFoundException } from '@nestjs/common';

import { Notification, Prisma } from '@prisma/client';

import { PrismaService } from 'src/prisma/prisma.service';
import { NotificationQueryDto } from './dtos/notification-query.dto';

@Injectable()
export class NotificationService {
  private readonly logger = new Logger(NotificationService.name);

  constructor(private readonly prisma: PrismaService) {}

  /**
   * CREATE NOTIFICATION
   */
  async send(data: Prisma.NotificationCreateInput): Promise<Notification> {
    try {
      const notification = await this.prisma.notification.create({
        data: {
          ...data,
          sentAt: new Date(),
        },
      });

      return notification;
    } catch (error) {
      this.logger.error(
        'Failed to create notification',
        error instanceof Error ? error.stack : String(error),
      );

      throw error;
    }
  }

  /**
   * GET USER NOTIFICATIONS
   */
  async getUserNotifications(userId: string, query: NotificationQueryDto) {
    const page = query.page || 1;
    const limit = query.limit || 20;
    const skip = (page - 1) * limit;

    const where: Prisma.NotificationWhereInput = {
      userId,
      isDeleted: false,

      ...(query.unreadOnly && {
        isRead: false,
      }),

      OR: [
        {
          expiresAt: null,
        },
        {
          expiresAt: {
            gt: new Date(),
          },
        },
      ],
    };

    const [notifications, total] = await Promise.all([
      this.prisma.notification.findMany({
        where,
        skip,
        take: limit,
        orderBy: {
          createdAt: 'desc',
        },
      }),

      this.prisma.notification.count({
        where,
      }),
    ]);

    return {
      data: notifications,

      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  /**
   * GET UNREAD COUNT
   */
  async getUnreadCount(userId: string) {
    const count = await this.prisma.notification.count({
      where: {
        userId,
        isRead: false,
        isDeleted: false,

        OR: [
          {
            expiresAt: null,
          },
          {
            expiresAt: {
              gt: new Date(),
            },
          },
        ],
      },
    });

    return {
      unreadCount: count,
    };
  }

  /**
   * MARK SINGLE AS READ
   */
  async markAsRead(notificationId: string, userId: string) {
    const notification = await this.prisma.notification.findFirst({
      where: {
        id: notificationId,
        userId,
        isDeleted: false,
      },
    });

    if (!notification) {
      throw new NotFoundException('Notification not found');
    }

    if (notification.isRead) {
      return {
        message: 'Notification already read',
      };
    }

    return this.prisma.notification.update({
      where: {
        id: notificationId,
      },

      data: {
        isRead: true,
        readAt: new Date(),
      },
    });
  }

  /**
   * MARK ALL AS READ
   */
  async markAllAsRead(userId: string) {
    const result = await this.prisma.notification.updateMany({
      where: {
        userId,
        isRead: false,
        isDeleted: false,
      },

      data: {
        isRead: true,
        readAt: new Date(),
      },
    });

    return {
      message: 'All notifications marked as read',
      updatedCount: result.count,
    };
  }

  /**
   * SOFT DELETE
   */
  async softDelete(notificationId: string, userId: string) {
    const notification = await this.prisma.notification.findFirst({
      where: {
        id: notificationId,
        userId,
        isDeleted: false,
      },
    });

    if (!notification) {
      throw new NotFoundException('Notification not found');
    }

    return this.prisma.notification.update({
      where: {
        id: notificationId,
      },

      data: {
        isDeleted: true,
      },
    });
  }

  /**
   * GET SCHEDULED NOTIFICATIONS
   * Useful for cron jobs / queue workers
   */
  async getPendingScheduledNotifications() {
    return this.prisma.notification.findMany({
      where: {
        scheduledAt: {
          lte: new Date(),
        },

        isDelivered: false,
        isDeleted: false,
      },

      orderBy: {
        scheduledAt: 'asc',
      },
    });
  }

  /**
   * MARK AS DELIVERED
   */
  async markAsDelivered(notificationId: string) {
    return this.prisma.notification.update({
      where: {
        id: notificationId,
      },

      data: {
        isDelivered: true,
        deliveredAt: new Date(),
      },
    });
  }
}
