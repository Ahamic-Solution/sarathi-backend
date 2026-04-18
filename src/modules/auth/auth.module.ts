import { forwardRef, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { StringValue } from 'ms';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth-guard';
import { PrismaModule } from 'src/prisma/prisma.module';
import { EmailModule } from '../email/emai.module';
import { OtpModule } from '../otp/otp.module';
import { UserModule } from '../user/user.module';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
@Module({
  imports: [
    PrismaModule, // ✅ IMPORTANT
    EmailModule,
    ConfigModule,
    OtpModule,
    forwardRef(() => UserModule),

    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.getOrThrow<string>('jwt.accessSecret'),
        signOptions: {
          expiresIn: configService.getOrThrow<StringValue>(
            'jwt.accessExpiresIn',
          ),
        },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtAuthGuard],
  exports: [AuthService, JwtModule, JwtAuthGuard],
})
export class AuthModule {}
