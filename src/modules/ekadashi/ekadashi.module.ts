import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { EkadashiController } from './ekadashi.controller';
import { EkadashiService } from './ekadashi.service';

@Module({
  imports: [AuthModule],
  controllers: [EkadashiController],
  providers: [EkadashiService],
})
export class EkadashiModule {}
