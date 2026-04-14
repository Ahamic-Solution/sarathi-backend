import { Injectable } from '@nestjs/common';

@Injectable()
export class PushService {
  async sendPush(payload: any) {
    console.log('Push notification:', payload);
    // integrate OneSignal later
  }
}
