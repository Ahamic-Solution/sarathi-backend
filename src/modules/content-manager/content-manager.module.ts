import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { ContentManagerController } from './content-manager.controller';
import { ContentManagerService } from './content-manager.service';

@Module({
  imports: [AuthModule],
  controllers: [ContentManagerController],
  providers: [ContentManagerService],
})
export class ContentManagerModule {}
