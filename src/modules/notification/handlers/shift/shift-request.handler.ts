import {
  NotificationAction,
  NotificationEntityType,
  NotificationType,
} from '@prisma/client';
import { NotificationHandler } from '../../types/notification-handler.interface';

export class ShiftRequestHandler implements NotificationHandler {
  event = 'shift.request.created';

  handle(payload: any) {
    return [
      {
        userId: payload.receiverId,
        title: 'New Shift Request',
        message: `You got a shift request from ${payload.senderName}`,

        type: NotificationType.BOOKMARK,
        entity: NotificationEntityType.CATEGORY,
        entityId: payload.shiftId,

        action: NotificationAction.VIEW,

        metadata: {
          senderId: payload.senderId,
          senderName: payload.senderName,
        },
      },
    ];
  }
}
