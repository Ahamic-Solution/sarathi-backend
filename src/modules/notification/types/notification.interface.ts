export interface NotificationPayload {
  userId: string;

  title: string;
  message: string;

  type: string;
  entity: string;
  entityId: string;

  action: string;

  metadata?: Record<string, any>;
}
