import { NotificationAction } from '../../constants/notification.action';
import { NotificationEntity } from '../../constants/notification.entity';
import { NotificationType } from '../../constants/notification.type';
import { NotificationHandler } from '../../types/notification-handler.interface';

export class OrderCreatedHandler implements NotificationHandler {
  event = 'order.created';

  handle(payload: any) {
    return [
      {
        userId: payload.bartender,
        title: 'New Order',
        message: `Order #${payload.orderCode}`,

        type: NotificationType.ORDER_CREATED,
        entity: NotificationEntity.ORDER,
        entityId: payload.orderId,

        action: NotificationAction.VIEW,
      },
      {
        userId: payload.customer,
        title: 'Order Placed',
        message: `Your order #${payload.orderCode}`,

        type: NotificationType.ORDER_CREATED,
        entity: NotificationEntity.ORDER,
        entityId: payload.orderId,

        action: NotificationAction.VIEW,
      },
    ];
  }
}
