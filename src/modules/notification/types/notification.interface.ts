// export interface NotificationPayload {
//   userId: string;

//   title: string;
//   message: string;

//   type: string;
//   entity: string;
//   entityId: string;

//   action: string;

//   metadata?: Record<string, any>;
// }

import {
  NotificationAction,
  NotificationChannel,
  NotificationEntityType,
  NotificationType,
} from '@prisma/client';

export interface NotificationPayload {
  userId: string;
  title: string;
  message: string;
  type: NotificationType;
  entity: NotificationEntityType;
  entityId?: string;
  action: NotificationAction;
  channel?: NotificationChannel; // default: BOTH
  scheduledAt?: Date;
  expiresAt?: Date;
  metadata?: Record<string, any>;
  eventId?: string; // idempotency key — set this to prevent duplicates
}

export interface BatchNotificationPayload {
  userIds: string[];
  title: string;
  message: string;
  type: NotificationType;
  entity: NotificationEntityType;
  action: NotificationAction;
  metadata?: Record<string, any>;
}

export interface BroadcastPayload {
  title: string;
  message: string;
  type: NotificationType;
  entity: NotificationEntityType;
  action: NotificationAction;
  metadata?: Record<string, any>;
  // optional filter
  filter?: {
    platform?: 'ANDROID' | 'IOS' | 'WEB';
  };
}
