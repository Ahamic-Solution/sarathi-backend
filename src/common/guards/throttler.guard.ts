// import { Injectable } from '@nestjs/common';
// import { ThrottlerGuard, ThrottlerRequest } from '@nestjs/throttler';

import { Injectable } from '@nestjs/common';
import { ThrottlerGuard, ThrottlerRequest } from '@nestjs/throttler';

// @Injectable()
// export class CustomThrottlerGuard extends ThrottlerGuard {
//   protected async getTracker(req: Record<string, any>): Promise<string> {
//     const forwarded = req.headers['x-forwarded-for'];

//     if (forwarded) {
//       const ip = forwarded.split(',')[0].trim();
//       console.log('Using forwarded IP:', ip);
//       return ip;
//     }

//     console.log('Using req.ip:', req.ip);
//     return req.ip;
//   }

//   async handleRequest(requestProps: ThrottlerRequest): Promise<boolean> {
//     console.log('🚀 Throttler HIT');
//     return super.handleRequest(requestProps);
//   }
// }

@Injectable()
export class CustomThrottlerGuard extends ThrottlerGuard {
  protected async getTracker(req: Record<string, any>): Promise<string> {
    const forwarded = req.headers['x-forwarded-for'];
    const ip = forwarded
      ? forwarded.split(',')[0].trim()
      : (req.ip ?? req.socket?.remoteAddress);

    console.log('=== THROTTLER DEBUG ===');
    console.log('Tracker IP:', ip);
    console.log('All IPs:', {
      forwarded,
      reqIp: req.ip,
      socket: req.socket?.remoteAddress,
    });
    console.log('======================');

    return ip;
  }

  async handleRequest(requestProps: ThrottlerRequest): Promise<boolean> {
    const { context, limit, ttl } = requestProps;
    const req = context.switchToHttp().getRequest();

    console.log(`🚀 Throttler | limit: ${limit} | ttl: ${ttl}ms`);

    try {
      const result = await super.handleRequest(requestProps);
      console.log('✅ Request allowed');
      return result;
    } catch (e) {
      console.log('🚫 Request BLOCKED by throttler');
      throw e;
    }
  }
}
