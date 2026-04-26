import { Module } from '@nestjs/common';
import { EkadashiService } from './ekadashi.service';
import { EkadashiController } from './ekadashi.controller';

@Module({
  controllers: [EkadashiController],
  providers: [EkadashiService],
})
export class EkadashiModule {}
