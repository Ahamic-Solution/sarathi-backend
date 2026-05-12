import { Module } from '@nestjs/common';
import { GiftController } from './controllers/gift.controller';
import { GiftService } from './services/gift.service';

@Module({
  controllers: [GiftController],
  providers: [GiftService],
})
export class GiftModule {}
