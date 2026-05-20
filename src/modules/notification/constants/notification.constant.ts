// Events your system emits — must match EventPayloadMap keys
export const NOTIFICATION_EVENTS = {
  EKADASHI_REMINDER: 'ekadashi.reminder',
  PARANA_REMINDER: 'parana.reminder',
  STREAK_UPDATE: 'streak.update',
  DAILY_QUOTE: 'daily.quote',
  BOOKMARK_CREATED: 'bookmark.created',
  GIFT_REDEEMED: 'gift.redeemed',
} as const;

export type NotificationEventKey = keyof typeof NOTIFICATION_EVENTS;
