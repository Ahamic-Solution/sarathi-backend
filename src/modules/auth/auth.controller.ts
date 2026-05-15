import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth-guard';
import type { JwtDecodedUser } from 'src/common/interfaces/jwt-decoded-user.interface';
import { AuthService } from './auth.service';
import { ChangePasswordDto } from './dto/change-password.dto';
import { LoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { ResendResetCodeDTO } from './dto/resend-reset-code.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  // login----------
  @Throttle({
    short: { limit: 2, ttl: 1000 }, // 2 req/sec
    medium: { limit: 5, ttl: 10000 }, // 5 req/10sec
    long: { limit: 10, ttl: 60000 }, // 10 req/min
  })
  @Post('login')
  async login(@Body() dto: LoginDto) {
    const result = await this.authService.login(dto.email, dto.password);
    return {
      message: 'User login successfull',
      data: result,
    };
  }

  @Post('refresh-token')
  async refreshToken(@Body() dto: RefreshTokenDto) {
    return this.authService.refreshToken(dto.token);
  }

  @Post('reset-password')
  async resetPassword(@Body() dto: ResetPasswordDto) {
    return this.authService.resetPassword(dto);
  }

  @Post('change-password')
  @UseGuards(JwtAuthGuard)
  async changePassword(
    @CurrentUser() user: JwtDecodedUser,
    @Body() dto: ChangePasswordDto,
  ) {
    return this.authService.changePassword(
      user,
      dto.oldPassword,
      dto.newPassword,
      dto.confirmNewPassword,
    );
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  getProfile(@CurrentUser() user: JwtDecodedUser) {
    return user;
  }

  // forgot password
  @Throttle({ default: { limit: 3, ttl: 300000 } })
  @Post('forgot-password')
  async forgotPassword(@Body('email') email: string) {
    const result = await this.authService.forgotPassword(email);
    return {
      statusCode: 200,
      message: 'Forgot password process initiated',
      data: result,
    };
  }

  // resend reset code
  @Throttle({ default: { limit: 3, ttl: 60000 } })
  @Post('resend-reset-code')
  async resendResetCode(@Body() dto: ResendResetCodeDTO) {
    const result = await this.authService.resendResetCode(dto.email);
    return {
      statusCode: HttpStatus.OK,
      message: 'Reset code resent successfully',
      data: result,
    };
  }
}
