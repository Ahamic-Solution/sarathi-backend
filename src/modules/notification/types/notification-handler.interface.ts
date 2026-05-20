// import { NotificationPayload } from './notification.interface';

// export interface NotificationHandler<T = any> {
//   event: string;
//   handle(payload: T): NotificationPayload[];
// }

import { NotificationPayload } from './notification.interface';

export interface NotificationHandler<T = any> {
  event: string;
  handle(payload: T): NotificationPayload[] | Promise<NotificationPayload[]>;
}
