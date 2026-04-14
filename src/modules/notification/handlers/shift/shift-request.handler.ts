import { NotificationAction } from '../../constants/notification.action';
import { NotificationEntity } from '../../constants/notification.entity';
import { NotificationType } from '../../constants/notification.type';
import { NotificationHandler } from '../../types/notification-handler.interface';

export class ShiftRequestHandler implements NotificationHandler {
  event = 'shift.request.created';

  handle(payload: any) {
    return [
      {
        userId: payload.receiverId,
        title: 'New Shift Request',
        message: `You got a shift request from ${payload.senderName}`,

        type: NotificationType.SHIFT_REQUESTED,
        entity: NotificationEntity.SHIFT,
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
