import { forwardRef, Module } from '@nestjs/common';
import { PrismaModule } from 'src/prisma/prisma.module';
import { AuthModule } from '../auth/auth.module';
import { EmailModule } from '../email/emai.module';
import { OtpModule } from '../otp/otp.module';
import { UserController } from './user.controller';
import { UserService } from './user.service';

@Module({
  imports: [EmailModule, forwardRef(() => AuthModule), PrismaModule, OtpModule],
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule {}
