import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { NOTIFICATION_EVENTS } from '../constants/notification.constant';
import { NotificationDispatcher } from '../dispatcher/notification.dispatcher';
import { NotificationService } from '../notification.service';

@Injectable()
export class NotificationListener {
  constructor(private readonly notificationService: NotificationService) {}

  @OnEvent(NOTIFICATION_EVENTS)
  async handleEvent(payload: any, event: string) {
    const notifications = NotificationDispatcher.dispatch(event, payload);

    for (const notification of notifications) {
      await this.notificationService.send(notification);
    }
  }
}
