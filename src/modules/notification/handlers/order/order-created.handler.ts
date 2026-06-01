import {
  NotificationAction,
  NotificationEntityType,
  NotificationType,
} from '@prisma/client';
import { NotificationHandler } from '../../types/notification-handler.interface';

export class OrderCreatedHandler implements NotificationHandler {
  event = 'order.created';

  handle(payload: any) {
    return [
      {
        userId: payload.bartender,
        title: 'New Order',
        message: `Order #${payload.orderCode}`,

        type: NotificationType.EKADASHI_REMINDER,
        entity: NotificationEntityType.EKADASHI,
        entityId: payload.orderId,

        action: NotificationAction.VIEW,
      },
      {
        userId: payload.customer,
        title: 'Order Placed',
        message: `Your order #${payload.orderCode}`,

        type: NotificationType.EKADASHI_REMINDER,
        entity: NotificationEntityType.CONTENT_MANAGER,
        entityId: payload.orderId,

        action: NotificationAction.VIEW,
      },
    ];
  }
}
