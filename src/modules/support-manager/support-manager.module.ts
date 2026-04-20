import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { SupportManagerController } from './support-manager.controller';
import { SupportManagerService } from './support-manager.service';

@Module({
  imports: [AuthModule],
  controllers: [SupportManagerController],
  providers: [SupportManagerService],
})
export class SupportManagerModule {}
