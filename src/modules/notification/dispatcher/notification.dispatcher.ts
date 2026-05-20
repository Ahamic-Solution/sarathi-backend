import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { EkadashiReminderHandler } from '../handlers/ekadashi/ekadashi-reminder.handler';
import { GiftRedeemedHandler } from '../handlers/gift/gift-redeemed.handler';
import { NotificationHandler } from '../types/notification-handler.interface';

@Injectable()
export class NotificationDispatcher implements OnModuleInit {
  private readonly logger = new Logger(NotificationDispatcher.name);

  private readonly handlerMap = new Map<string, NotificationHandler>();

  constructor(
    private readonly ekadashiHandler: EkadashiReminderHandler,
    private readonly giftRedeemedHandler: GiftRedeemedHandler,
  ) {}

  onModuleInit() {
    // add more handler
    const handlers: NotificationHandler[] = [
      this.ekadashiHandler,
      this.giftRedeemedHandler,
    ];

    for (const handler of handlers) {
      if (this.handlerMap.has(handler.event)) {
        throw new Error(
          `Duplicate handler registered for event: ${handler.event}`,
        );
      }

      this.handlerMap.set(handler.event, handler);

      this.logger.log(`Registered handler for event: ${handler.event}`);
    }
  }

  async dispatch(event: string, payload: unknown) {
    const handler = this.handlerMap.get(event);

    if (!handler) {
      this.logger.warn(`No handler registered for event: ${event}`);

      return [];
    }

    return handler.handle(payload);
  }
}
