import { forwardRef, Module } from '@nestjs/common';
import { EmailModule } from 'src/common/utils/email/email.module';
import { PrismaModule } from 'src/prisma/prisma.module';
import { AuthModule } from '../auth/auth.module';
import { UserController } from './user.controller';
import { UserService } from './user.service';

@Module({
  imports: [EmailModule, forwardRef(() => AuthModule), PrismaModule],
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule {}
