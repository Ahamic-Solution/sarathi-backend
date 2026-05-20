import { Injectable } from '@nestjs/common';
import {
  NotificationAction,
  NotificationChannel,
  NotificationEntityType,
  NotificationType,
} from '@prisma/client';
import { EventPayloadMap } from '../../types/event-payload.map';
import { NotificationHandler } from '../../types/notification-handler.interface';
import { NotificationPayload } from '../../types/notification.interface';

type Payload = EventPayloadMap['ekadashi.reminder'];

@Injectable()
export class EkadashiReminderHandler implements NotificationHandler<Payload> {
  event = 'ekadashi.reminder';

  handle(payload: Payload): NotificationPayload[] {
    return [
      {
        userId: payload.userId,
        title: '🌙 Ekadashi Tomorrow',
        message: `${payload.ekadashiName} is tomorrow. Time to prepare.`,
        type: NotificationType.EKADASHI_REMINDER,
        entity: NotificationEntityType.EKADASHI,
        entityId: payload.ekadashiId,
        action: NotificationAction.VIEW,
        channel: NotificationChannel.BOTH,
        eventId: `ekadashi-reminder-${payload.ekadashiId}-${payload.userId}`,
        metadata: { ekadashiName: payload.ekadashiName, date: payload.date },
      },
    ];
  }
}
