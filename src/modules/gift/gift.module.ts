import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { RedemptionController } from './controllers/redemption.controller';
import { GiftService } from './services/gift.service';
import { RedemptionService } from './services/redemption.service';

@Module({
  imports: [AuthModule],
  controllers: [RedemptionController],
  providers: [RedemptionService, GiftService],
})
export class GiftModule { }
