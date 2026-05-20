export interface EventPayloadMap {
  'ekadashi.reminder': {
    userId: string;
    ekadashiId: string;
    ekadashiName: string;
    date: string;
  };
  'parana.reminder': {
    userId: string;
    ekadashiId: string;
    paranaTime: string;
  };
  'streak.update': {
    userId: string;
    streakCount: number;
    milestone?: number;
  };
  'daily.quote': {
    userId: string;
    quoteId: string;
    quote: string;
  };
  'bookmark.created': {
    userId: string;
    bookId: string;
    bookTitle: string;
  };
}

export type NotificationEvent = keyof EventPayloadMap;
