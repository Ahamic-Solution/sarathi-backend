import { Module } from '@nestjs/common';
import { NormalUserService } from './normal_user.service';
import { NormalUserController } from './normal_user.controller';

@Module({
  controllers: [NormalUserController],
  providers: [NormalUserService],
})
export class NormalUserModule {}
