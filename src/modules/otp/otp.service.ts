import { HttpStatus, Injectable } from '@nestjs/common';
import { createHash, randomInt } from 'crypto';
import { AppError } from 'src/common/errors/app-error';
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

  private blockKey(type: string, target: string) {
    return `otp:block:${type}:${target}`;
  }

  private hash(value: string) {
    return createHash('sha256').update(value).digest('hex');
  }

  // ================= GENERATE OTP =================
  async generateOtp(type: string, target: string): Promise<string> {
    //  block check
    const blocked = await this.redis.get(this.blockKey(type, target));
    if (blocked) {
      throw new AppError(
        HttpStatus.TOO_MANY_REQUESTS,
        'Too many failed attempts. Try again later.',
      );
    }

    //  cooldown check
    const cooldown = await this.redis.get(this.cooldownKey(type, target));
    if (cooldown) {
      throw new AppError(
        HttpStatus.TOO_MANY_REQUESTS,
        'Please wait before requesting another OTP',
      );
    }

    const dailyKey = this.dailyLimitKey(type, target);

    const count = await this.redis.increment(dailyKey);

    if (count === 1) {
      await this.redis.expire(dailyKey, 86400); // 24h
    }

    if (count > 10) {
      throw new AppError(
        HttpStatus.TOO_MANY_REQUESTS,
        'Daily OTP limit exceeded',
      );
    }

    //  6-digit OTP
    const otp = randomInt(100000, 1000000).toString();

    await this.redis.set(
      this.key(type, target),
      {
        otpHash: this.hash(otp),
        attempts: 0,
      },
      this.TTL,
    );

    await this.redis.set(this.cooldownKey(type, target), true, 60);

    return otp;
  }

  // VERIFY OTP =================
  async verifyOtp(type: string, target: string, otp: string): Promise<boolean> {
    const key = this.key(type, target);
    const data = await this.redis.get<any>(key);

    if (!data) return false;

    // max attempt → block
    if (data.attempts >= this.MAX_ATTEMPTS) {
      await this.redis.del(key);
      await this.redis.set(this.blockKey(type, target), true, 300); // 5 min
      return false;
    }

    const hashed = this.hash(otp);

    if (hashed !== data.otpHash) {
      data.attempts += 1;
      const ttl = await this.redis.ttl(key);

      await this.redis.set(key, data, ttl > 0 ? ttl : this.TTL);

      return false;
    }

    await this.redis.del(key);
    return true;
  }

  async hasActiveOtp(type: string, target: string): Promise<boolean> {
    const data = await this.redis.get(this.key(type, target));
    return !!data;
  }

  // daily limit
  private dailyLimitKey(type: string, target: string) {
    return `otp:daily:${type}:${target}`;
  }
}
