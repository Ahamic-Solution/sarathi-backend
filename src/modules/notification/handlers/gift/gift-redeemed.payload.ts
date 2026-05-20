// gift-redeemed.payload.ts

export interface GiftRedeemedPayload {
  userId: string;
  redemptionId: string;
  giftId: string;
  giftName: string;
  pointsUsed: number;
}
