import { Module } from '@nestjs/common';
import { ContentManagerService } from './content-manager.service';
import { ContentManagerController } from './content-manager.controller';

@Module({
  controllers: [ContentManagerController],
  providers: [ContentManagerService],
})
export class ContentManagerModule {}
