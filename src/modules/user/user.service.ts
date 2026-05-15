import { HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { JwtService } from '@nestjs/jwt';
import { UserRole } from '@prisma/client';
import bcrypt from 'bcrypt';
import { AppError } from 'src/common/errors/app-error';
import { JwtDecodedUser } from 'src/common/interfaces/jwt-decoded-user.interface';
import { PrismaService } from 'src/prisma/prisma.service';
import { EMAIL_EVENTS } from '../email/constant/event.constants';
import { OtpService } from '../otp/otp.service';
import { RegisterUserDto } from './dto/register-user.dto';
import { ResendCodeDTO } from './dto/resend_code.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { verifyCodeDto } from './dto/verify-code.dto';
import { USER_ROLE } from './interfaces/user-role.type';
@Injectable()
export class UserService {
  constructor(
    private readonly prisma: PrismaService,
    // private readonly emailService: EmailService,
    private eventEmitter: EventEmitter2,
    private jwtService: JwtService,
    private config: ConfigService,
    private optService: OtpService,
  ) {}

  // ================= REGISTER USER =================
  async registerUser(dto: RegisterUserDto) {
    const { email, password, confirmPassword, ...userData } = dto;

    if (password !== confirmPassword) {
      throw new AppError(
        HttpStatus.BAD_REQUEST,
        "Password and confirm password doesn't match",
      );
    }
    const hashedPassword = await bcrypt.hash(
      password,
      Number(this.config.get('bcryptSaltRounds')),
    );

    const existingUser = await this.prisma.user.findUnique({
      where: { email },
      include: { normalUser: true },
    });

    // Already verified user
    if (existingUser && existingUser.isVerified) {
      throw new AppError(HttpStatus.BAD_REQUEST, 'User already exists');
    }

    try {
      let result;

      // Exists but NOT verified
      if (existingUser && !existingUser.isVerified) {
        result = await this.prisma.$transaction(async (tx) => {
          const updatedUser = await tx.user.update({
            where: { id: existingUser.id },
            data: {
              password: hashedPassword,
            },
          });

          const updatedProfile = await tx.normalUser.update({
            where: { id: existingUser.profileId as string },
            data: {
              ...userData,
              email,
            },
          });

          return { user: updatedUser, normalUser: updatedProfile };
        });
      }
      //  New user → CREATE
      else {
        result = await this.prisma.$transaction(async (tx) => {
          const user = await tx.user.create({
            data: {
              email,
              password: hashedPassword,
              role: UserRole.USER,
            },
          });

          const normalUser = await tx.normalUser.create({
            data: {
              ...userData,
              email,
              userId: user.id,
            },
          });

          await tx.user.update({
            where: { id: user.id },
            data: {
              profileId: normalUser.id,
            },
          });

          return { user, normalUser };
        });
      }
      let otp: string;

      try {
        otp = await this.optService.generateOtp('signup', email);
      } catch (error) {
        throw new AppError(HttpStatus.TOO_MANY_REQUESTS, error.message);
      }
      // send email for otp
      this.eventEmitter.emit(EMAIL_EVENTS.USER_CREATED, {
        email: email,
        name: result.normalUser.name,
        verifyCode: otp,
      });

      return result.normalUser;
    } catch (error) {
      throw new AppError(
        HttpStatus.INTERNAL_SERVER_ERROR,
        error.message || 'Transaction failed',
      );
    }
  }

  // ================= VERIFY CODE =================

  async verifyCode(dto: verifyCodeDto) {
    const { email, code } = dto;

    // 1. Check user exists
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new AppError(HttpStatus.BAD_REQUEST, 'Invalid request');
    }

    if (user.isVerified) {
      throw new AppError(HttpStatus.BAD_REQUEST, 'User already verified');
    }

    // 2. VERIFY OTP FROM REDIS
    const isValid = await this.optService.verifyOtp(
      'signup',
      email,
      code.toString(),
    );

    if (!isValid) {
      throw new AppError(HttpStatus.BAD_REQUEST, 'Invalid or expired OTP');
    }

    // 3. Update user verification
    const updatedUser = await this.prisma.user.update({
      where: { email },
      data: {
        isVerified: true,
      },
    });

    // 4. Generate tokens (optional: auto-login after verify)
    const tokens = await this.generateTokens(updatedUser);

    return tokens;
  }

  async resendRegisterVerifyCode(dto: ResendCodeDTO) {
    const user = await this.prisma.user.findFirst({
      where: { email: dto.email },
      include: {
        normalUser: {
          select: {
            name: true,
            email: true,
          },
        },
      },
    });

    if (!user) {
      throw new AppError(HttpStatus.NOT_FOUND, 'User not found');
    }

    if (user.isVerified) {
      throw new AppError(HttpStatus.CONFLICT, 'This account already verified');
    }

    if (!user.normalUser) {
      throw new AppError(HttpStatus.BAD_REQUEST, 'User profile not found');
    }
    const hasOtp = await this.optService.hasActiveOtp('signup', dto.email);

    if (!hasOtp) {
      throw new AppError(
        HttpStatus.BAD_REQUEST,
        'No active reset request found. Please request a password reset first',
      );
    }

    const otp = await this.optService.generateOtp('signup', user.email);

    this.eventEmitter.emit(EMAIL_EVENTS.USER_CREATED, {
      email: user.email,
      name: user.normalUser.name,
      verifyCode: otp,
    });
  }

  // ================= GET MY PROFILE =================
  async getMyProfile(userData: JwtDecodedUser) {
    if (userData.role === USER_ROLE.USER) {
      return this.prisma.normalUser.findUnique({
        where: { id: userData.profileId },
      });
    }

    throw new AppError(HttpStatus.FORBIDDEN, 'Access denied');
  }

  // ================= FIND ALL USERS =================
  async findAll() {
    return this.prisma.user.findMany();
  }

  // ================= FIND ONE =================
  async findOne(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
    });

    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  // ================= UPDATE =================
  async update(id: string, dto: UpdateUserDto) {
    const user = await this.prisma.user.findUnique({
      where: { id },
    });

    if (!user) throw new NotFoundException('User not found');

    return this.prisma.user.update({
      where: { id },
      data: dto,
    });
  }

  // ================= DELETE =================
  async remove(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
    });

    if (!user) throw new NotFoundException('User not found');

    await this.prisma.user.delete({
      where: { id },
    });
  }

  // generate tokens
  private generateTokens(user: any) {
    const payload = {
      id: user.id,
      email: user.email,
      role: user.role,
      profileId: user.profileId,
    };

    return {
      accessToken: this.jwtService.sign(payload, {
        secret: this.config.get('jwt.accessSecret'),
        expiresIn: this.config.get('jwt.accessExpiresIn'),
      }),
      refreshToken: this.jwtService.sign(payload, {
        secret: this.config.get('jwt.refreshSecret'),
        expiresIn: this.config.get('jwt.refreshExpiresIn'),
      }),
    };
  }
}
