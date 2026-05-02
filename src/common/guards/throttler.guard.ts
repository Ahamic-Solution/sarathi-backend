import { Injectable } from '@nestjs/common';
import { ThrottlerGuard, ThrottlerRequest } from '@nestjs/throttler';

@Injectable()
export class CustomThrottlerGuard extends ThrottlerGuard {
  protected async getTracker(req: Record<string, any>): Promise<string> {
    const forwarded = req.headers['x-forwarded-for'];

    if (forwarded) {
      const ip = forwarded.split(',')[0].trim();
      console.log('Using forwarded IP:', ip);
      return ip;
    }

    console.log('Using req.ip:', req.ip);
    return req.ip;
  }

  async handleRequest(requestProps: ThrottlerRequest): Promise<boolean> {
    console.log('🚀 Throttler HIT');
    return super.handleRequest(requestProps);
  }
}
