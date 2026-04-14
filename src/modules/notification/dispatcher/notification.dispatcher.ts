import { OrderCreatedHandler } from '../handlers/order/order-created.handler';
import { ShiftRequestHandler } from '../handlers/shift/shift-request.handler';

const handlers = [new OrderCreatedHandler(), new ShiftRequestHandler()];

export class NotificationDispatcher {
  private static map = new Map(handlers.map((h) => [h.event, h]));

  static dispatch(event: string, payload: any) {
    const handler = this.map.get(event);
    if (!handler) return [];
    return handler.handle(payload);
  }
}
