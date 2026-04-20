import {
  CanActivate,
  ExecutionContext,
  HttpStatus,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { PrismaService } from 'src/prisma/prisma.service';
import { AppError } from '../errors/app-error';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private jwtService: JwtService,
    private configService: ConfigService,
    private prisma: PrismaService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<Request>();
    const token = req.headers.authorization;

    if (!token) {
      throw new UnauthorizedException('You are not authorized');
    }

    let decoded: any;

    try {
      decoded = await this.jwtService.verifyAsync(token, {
        secret: this.configService.get<string>('jwt.accessSecret'),
      });
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        throw new AppError(HttpStatus.UNAUTHORIZED, 'Token has expired');
      } else if (error.name === 'JsonWebTokenError') {
        throw new AppError(HttpStatus.UNAUTHORIZED, 'Invalid token');
      } else {
        console.error('Unexpected JWT error:', error);
        throw new AppError(
          HttpStatus.INTERNAL_SERVER_ERROR,
          'Token verification failed',
        );
      }
    }

    if (!decoded) {
      throw new AppError(HttpStatus.UNAUTHORIZED, 'Invalid token');
    }

    const { id, iat } = decoded;

    // 🔥 Prisma user fetch
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        role: true,
        isVerified: true,
        isBlocked: true,
        isActive: true,
        passwordChangedAt: true,
      },
    });

    if (!user) throw new UnauthorizedException('User not found');
    if (!user.isVerified) throw new UnauthorizedException('User not verified');
    if (user.isBlocked) throw new UnauthorizedException('User is blocked');
    if (!user.isActive) {
      throw new UnauthorizedException('User is inactive');
    }
    if (
      user.passwordChangedAt &&
      this.isJWTIssuedBeforePasswordChange(user.passwordChangedAt, iat)
    ) {
      throw new AppError(
        HttpStatus.FORBIDDEN,
        'Token was issued before password change',
      );
    }

    req.user = decoded;

    return true;
  }

  private isJWTIssuedBeforePasswordChange(
    passwordChangedAt: Date,
    jwtIssuedAt: number,
  ): boolean {
    const passwordChangedTimestamp = Math.floor(
      new Date(passwordChangedAt).getTime() / 1000,
    );

    return passwordChangedTimestamp > jwtIssuedAt;
  }
}
