import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { GiftController } from './controllers/gift.controller';
import { RedemptionController } from './controllers/redemption.controller';
import { GiftService } from './services/gift.service';
import { RedemptionService } from './services/redemption.service';

@Module({
  imports: [AuthModule],
  controllers: [RedemptionController, GiftController],
  providers: [RedemptionService, GiftService],
})
export class GiftModule {}
