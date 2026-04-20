import { Module } from '@nestjs/common';
import { SupportManagerService } from './support-manager.service';
import { SupportManagerController } from './support-manager.controller';

@Module({
  controllers: [SupportManagerController],
  providers: [SupportManagerService],
})
export class SupportManagerModule {}
