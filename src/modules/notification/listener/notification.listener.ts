import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { NotificationDispatcher } from '../dispatcher/notification.dispatcher';
import { NotificationService } from '../notification.service';

@Injectable()
export class NotificationListener {
  private readonly logger = new Logger(NotificationListener.name);

  constructor(
    private readonly dispatcher: NotificationDispatcher,
    private readonly notificationService: NotificationService,
  ) {}

  @OnEvent('ekadashi.*')
  @OnEvent('parana.*')
  @OnEvent('streak.*')
  @OnEvent('daily.*')
  @OnEvent('bookmark.*')
  @OnEvent('gift.*')
  async handleEvent(payload: unknown, event: string) {
    this.logger.log(`Handling event: ${event}`);

    try {
      const notifications = await this.dispatcher.dispatch(event, payload);

      await Promise.all(
        notifications.map((notification) =>
          this.notificationService.send(notification),
        ),
      );
    } catch (err) {
      this.logger.error(
        `Failed to handle event ${event}`,
        err instanceof Error ? err.stack : String(err),
      );
    }
  }
}
