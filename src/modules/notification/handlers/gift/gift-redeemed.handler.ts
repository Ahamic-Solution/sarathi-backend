import { Injectable } from '@nestjs/common';

import {
  NotificationAction,
  NotificationEntityType,
  NotificationType,
} from '@prisma/client';

import { NotificationHandler } from '../../types/notification-handler.interface';

import { NOTIFICATION_EVENTS } from '../../constants/notification.constant';
import { GiftRedeemedPayload } from './gift-redeemed.payload';

@Injectable()
export class GiftRedeemedHandler implements NotificationHandler {
  event = NOTIFICATION_EVENTS.GIFT_REDEEMED;

  async handle(payload: GiftRedeemedPayload) {
    return [
      {
        userId: payload.userId,

        title: 'Gift Redeemed Successfully 🎉',

        message: `You redeemed "${payload.giftName}" successfully using ${payload.pointsUsed} points.`,

        type: NotificationType.BOOKMARK,

        entity: NotificationEntityType.ADMIN,

        entityId: payload.giftId,

        action: NotificationAction.VIEW,

        metadata: {
          redemptionId: payload.redemptionId,
        },
      },
    ];
  }
}
