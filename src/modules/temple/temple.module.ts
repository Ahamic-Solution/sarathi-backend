import { Module } from '@nestjs/common';
import { TempleService } from './temple.service';
import { TempleController } from './temple.controller';

@Module({
  controllers: [TempleController],
  providers: [TempleService],
})
export class TempleModule {}
