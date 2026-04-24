import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { TempleController } from './temple.controller';
import { TempleService } from './temple.service';

@Module({
  imports: [AuthModule],
  controllers: [TempleController],
  providers: [TempleService],
})
export class TempleModule {}
