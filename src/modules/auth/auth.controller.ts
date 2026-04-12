import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth-guard';
import type { JwtDecodedUser } from 'src/common/interfaces/jwt-decoded-user.interface';
import { AuthService } from './auth.service';
import { ChangePasswordDto } from './dto/change-password.dto';
import { LoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  // login----------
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
    );
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  getProfile(@CurrentUser() user: JwtDecodedUser) {
    return user;
  }

  // forgot password
  @Post('forgot-password')
  async forgotPassword(@Body('email') email: string) {
    const result = await this.authService.forgotPassword(email);
    return {
      statusCode: 200,
      message: 'Forgot password process initiated',
      data: result,
    };
  }

  // verify reset otp
  @Post('verify-reset-otp')
  async verifyResetOtp(@Body() payload: { email: string; resetCode: number }) {
    const result = await this.authService.verifyResetOtp(
      payload.email,
      payload.resetCode,
    );
    return {
      statusCode: HttpStatus.OK,
      message: 'Reset OTP verified successfully',
      data: result,
    };
  }

  // resend reset code
  @Post('resend-reset-code')
  async resendResetCode(@Body('email') email: string) {
    const result = await this.authService.resendResetCode(email);
    return {
      statusCode: HttpStatus.OK,
      message: 'Reset code resent successfully',
      data: result,
    };
  }
}
