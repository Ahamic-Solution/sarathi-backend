import {
  ForbiddenException,
  HttpStatus,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import resetPasswordEmailBody from 'src/common/emails/resetPasswordEmailBody';
import { AppError } from 'src/common/errors/app-error';
import { JwtDecodedUser } from 'src/common/interfaces/jwt-decoded-user.interface';
import { PrismaService } from 'src/prisma/prisma.service';
import { EMAIL_EVENTS } from '../email/constant/event.constants';
import { EmailService } from '../email/emai.service';
import { OtpService } from '../otp/otp.service';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private config: ConfigService,
    private emailService: EmailService,
    private eventEmitter: EventEmitter2,
    private optService: OtpService,
  ) {}

  // login ------------------------
  async login(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });

    if (!user) throw new NotFoundException('Invalid email or password');
    if (user.isDeleted) throw new ForbiddenException('User deleted');
    if (user.isBlocked) throw new ForbiddenException('User blocked');
    if (!user.isVerified)
      throw new ForbiddenException('Please verify your email');

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new UnauthorizedException('Invalid email or password');

    return this.generateTokens(user);
  }

  // change password ---------------------
  async changePassword(
    userData: JwtDecodedUser,
    oldPassword: string,
    newPassword: string,
  ) {
    const user = await this.prisma.user.findUnique({
      where: { id: userData.id },
    });

    if (!user) throw new NotFoundException('User not found');

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) throw new ForbiddenException('Old password is incorrect');

    await this.prisma.user.update({
      where: { id: user.id },
      data: {
        password: await bcrypt.hash(
          newPassword,
          +this.config.get('bcrypt_salt_rounds'),
        ),
        passwordChangedAt: new Date(),
      },
    });

    return null;
  }

  // refresh token --------------------
  async refreshToken(token: string) {
    let decoded: JwtDecodedUser;

    try {
      decoded = this.jwtService.verify(token, {
        secret: this.config.get('jwt.refreshSecret'),
      });
    } catch (err) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const user = await this.prisma.user.findUnique({
      where: { id: decoded.id },
    });

    if (!user || !user.refreshTokenHash) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isValid = await bcrypt.compare(token, user.refreshTokenHash);

    if (!isValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (user.passwordChangedAt) {
      const changedAt = Math.floor(
        new Date(user.passwordChangedAt).getTime() / 1000,
      );

      if (decoded.iat < changedAt) {
        throw new UnauthorizedException('Session expired');
      }
    }

    return this.generateTokens(user);
  }

  // reset password ----------------
  async resetPassword(payload: {
    email: string;
    otp: string;
    password: string;
    confirmPassword: string;
  }) {
    const { email, otp, password, confirmPassword } = payload;

    if (password !== confirmPassword) {
      throw new AppError(
        HttpStatus.BAD_REQUEST,
        "Password and confirm password doesn't match",
      );
    }

    const user = await this.prisma.user.findUnique({ where: { email } });

    if (!user) throw new NotFoundException('User not found');

    if (user.isDeleted)
      throw new AppError(HttpStatus.FORBIDDEN, 'User deleted');

    if (user.isBlocked)
      throw new AppError(HttpStatus.FORBIDDEN, 'User blocked');

    const isValid = await this.optService.verifyOtp(
      'reset-password',
      email,
      otp,
    );

    if (!isValid) {
      throw new AppError(HttpStatus.BAD_REQUEST, 'Invalid or expired OTP');
    }

    const hashed = await bcrypt.hash(
      password,
      Number(this.config.get('bcryptSaltRounds')),
    );

    await this.prisma.user.update({
      where: { email },
      data: {
        password: hashed,
        passwordChangedAt: new Date(),
      },
    });

    return this.generateTokens(user);
  }
  // forgot password ----------------
  async forgotPassword(email: string) {
    const user = await this.prisma.user.findUnique({
      where: { email },
      include: {
        normalUser: {
          select: {
            email: true,
            name: true,
          },
        },
      },
    });

    if (!user) throw new NotFoundException('User not found');
    if (user.isDeleted) throw new ForbiddenException('User deleted');
    if (user.isBlocked) throw new ForbiddenException('User blocked');

    if (!user.normalUser) {
      throw new AppError(HttpStatus.NOT_FOUND, 'Profile not found');
    }

    let otp: string;
    try {
      otp = await this.optService.generateOtp('reset-password', email);
    } catch (error) {
      throw new AppError(HttpStatus.TOO_MANY_REQUESTS, error.message);
    }

    this.eventEmitter.emit(EMAIL_EVENTS.FORGOT_PASSWORD, {
      email: email,
      name: user.normalUser.name,
      verifyCode: otp,
    });

    return null;
  }

  // verify reset otp
  async verifyResetOtp(email: string, otp: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });

    if (!user) throw new NotFoundException('User not found');

    if (user.isDeleted)
      throw new AppError(HttpStatus.FORBIDDEN, 'User deleted');

    if (user.isBlocked)
      throw new AppError(HttpStatus.FORBIDDEN, 'User blocked');

    const isValid = await this.optService.verifyOtp(
      'reset-password',
      email,
      otp,
    );

    if (!isValid) {
      throw new AppError(HttpStatus.BAD_REQUEST, 'Invalid or expired OTP');
    }

    return true;
  }

  // resend reset code
  async resendResetCode(email: string) {
    const user = await this.prisma.user.findUnique({
      where: { email },
      include: {
        normalUser: {
          select: {
            name: true,
          },
        },
      },
    });

    if (!user) throw new NotFoundException('User not found');

    if (user.isDeleted) throw new ForbiddenException('User deleted');

    if (user.isBlocked) throw new ForbiddenException('User blocked');

    if (!user.normalUser) {
      throw new AppError(HttpStatus.BAD_REQUEST, 'Profile not found');
    }

    let otp: string;

    try {
      otp = await this.optService.generateOtp('reset-password', email);
    } catch (error) {
      throw new AppError(HttpStatus.TOO_MANY_REQUESTS, error.message);
    }

    await this.emailService.sendEmail({
      email: user.email,
      subject: 'Reset Code',
      html: resetPasswordEmailBody(user.normalUser.name, otp),
    });

    return null;
  }

  private async generateTokens(user: any) {
    const payload = {
      id: user.id,
      email: user.email,
      role: user.role,
      profileId: user.profileId,
    };

    const accessToken = this.jwtService.sign(payload, {
      secret: this.config.get('jwt.accessSecret'),
      expiresIn: this.config.get('jwt.accessExpiresIn'),
    });

    const refreshToken = this.jwtService.sign(payload, {
      secret: this.config.get('jwt.refreshSecret'),
      expiresIn: this.config.get('jwt.refreshExpiresIn'),
    });

    const hashedRefreshToken = await bcrypt.hash(refreshToken, 10);

    await this.prisma.user.update({
      where: { id: user.id },
      data: {
        refreshTokenHash: hashedRefreshToken,
      },
    });

    return {
      accessToken,
      refreshToken,
    };
  }
}
