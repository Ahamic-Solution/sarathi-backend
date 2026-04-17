import { Module } from '@nestjs/common';
import { RedisModule } from '../../infra/redis/redis.module';
import { OtpService } from './otp.service';

@Module({
  imports: [RedisModule],
  providers: [OtpService],
  exports: [OtpService],
})
export class OtpModule {}
