import { Injectable } from '@nestjs/common';
import { createHash, randomInt } from 'crypto';
import { RedisService } from '../../infra/redis/redis.service';

@Injectable()
export class OtpService {
  constructor(private readonly redis: RedisService) {}

  private TTL = 5 * 60; // 5 min
  private MAX_ATTEMPTS = 5;

  private key(type: string, target: string) {
    return `otp:${type}:${target}`;
  }

  private cooldownKey(type: string, target: string) {
    return `otp:cooldown:${type}:${target}`;
  }

  private hash(value: string) {
    return createHash('sha256').update(value).digest('hex');
  }

  async generateOtp(type: string, target: string): Promise<string> {
    const cooldown = await this.redis.get(this.cooldownKey(type, target));
    if (cooldown) {
      throw new Error('Please wait before requesting another OTP');
    }

    const otp = randomInt(10000, 100000).toString();

    await this.redis.set(
      this.key(type, target),
      {
        otpHash: this.hash(otp),
        attempts: 0,
      },
      this.TTL,
    );

    // 60s resend cooldown
    await this.redis.set(this.cooldownKey(type, target), true, 60);

    return otp;
  }

  async verifyOtp(type: string, target: string, otp: string): Promise<boolean> {
    const data = await this.redis.get<any>(this.key(type, target));

    if (!data) return false;

    if (data.attempts >= this.MAX_ATTEMPTS) {
      await this.redis.del(this.key(type, target));
      return false;
    }

    const hashed = this.hash(otp);

    if (hashed !== data.otpHash) {
      data.attempts += 1;
      await this.redis.set(this.key(type, target), data, this.TTL);
      return false;
    }

    await this.redis.del(this.key(type, target));
    return true;
  }
}
