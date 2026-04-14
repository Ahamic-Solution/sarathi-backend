export interface EventPayloadMap {
  'order.created': {
    orderId: string;
    orderCode: string;
    bartender: string;
    customer: string;
  };

  'shift.request.created': {
    receiverId: string;
    senderId: string;
    senderName: string;
    shiftId: string;
  };

  'job.application.accepted': {
    jobId: string;
    bartender: string;
  };
}
