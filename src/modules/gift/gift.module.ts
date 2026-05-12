import { Module } from '@nestjs/common';
import { RedemptionController } from './controllers/redemption.controller';
import { GiftService } from './services/gift.service';
import { RedemptionService } from './services/redemption.service';

@Module({
  controllers: [RedemptionController],
  providers: [RedemptionService, GiftService],
})
export class GiftModule { }
