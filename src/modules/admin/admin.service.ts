import { HttpStatus, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { Prisma, UserRole } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { AppError } from 'src/common/errors/app-error';
import { PrismaService } from 'src/prisma/prisma.service';
import { EMAIL_EVENTS } from '../email/constant/event.constants';
import { CreateAdminDto } from './dto/create-admin.dto';

@Injectable()
export class AdminService {
  constructor(
    private prisma: PrismaService,
    private config: ConfigService,
    private eventEmitter: EventEmitter2,
  ) {}

  async createAdminIntoDb(dto: CreateAdminDto) {
    const { password, confirmPassword, ...adminData } = dto;

    if (password !== confirmPassword) {
      throw new AppError(
        HttpStatus.BAD_REQUEST,
        'Password and confirm password do not match',
      );
    }

    const isExists = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (isExists) {
      throw new AppError(HttpStatus.BAD_REQUEST, 'This email already exist');
    }

    const hashedPassword = await bcrypt.hash(
      password,
      Number(this.config.get('bcryptSaltRounds')),
    );

    try {
      const result = await this.prisma.$transaction(async (tx) => {
        const user = await tx.user.create({
          data: {
            email: dto.email,
            password: hashedPassword,
            role: UserRole.ADMIN,
            isVerified: true,
          },
        });

        const admin = await tx.admin.create({
          data: {
            ...adminData,
            userId: user.id,
          },
        });

        await tx.user.update({
          where: { id: user.id },
          data: {
            profileId: admin.id,
          },
        });

        // send email for credential
        this.eventEmitter.emit(EMAIL_EVENTS.ADMIN_CREATED, {
          name: admin.name,
          email: admin.email,
          password: password,
        });

        return admin;
      });

      return result;
    } catch (error) {
      throw new AppError(
        HttpStatus.INTERNAL_SERVER_ERROR,
        'Transaction failed',
      );
    }
  }

  // get all admin
  async getAllAdminFromDB(query: Record<string, any>) {
    const safePage = Math.max(Number(query.page) || 1, 1);
    const safeLimit = Math.min(Math.max(Number(query.limit) || 10, 1), 100);
    const skip = (safePage - 1) * safeLimit;

    const searchTerm = query.searchTerm?.trim();
    const gender = query.gender;
    const sortBy = query.sortBy;
    const sortOrder: Prisma.SortOrder =
      query.sortOrder === 'asc' ? 'asc' : 'desc';

    const parseBoolean = (value: any): boolean | undefined => {
      if (value === 'true' || value === true) return true;
      if (value === 'false' || value === false) return false;
      return undefined;
    };

    const isActive = parseBoolean(query.isActive);

    const allowedSortFields = ['name', 'createdAt', 'gender'];
    let orderBy: Prisma.AdminOrderByWithRelationInput = { createdAt: 'desc' };

    if (sortBy && allowedSortFields.includes(sortBy)) {
      orderBy = {
        [sortBy]: sortOrder,
      };
    }

    const where: any = {};

    if (searchTerm) {
      where.OR = [
        {
          name: {
            contains: searchTerm,
            mode: 'insensitive',
          },
        },
        {
          user: {
            email: {
              contains: searchTerm,
              mode: 'insensitive',
            },
          },
        },
      ];
    }

    if (gender) {
      where.gender = gender;
    }

    if (isActive !== undefined) {
      where.user = {
        ...(where.user || {}),
        isActive,
      };
    }

    // --- Query execution ---
    const [admins, total] = await Promise.all([
      this.prisma.admin.findMany({
        where,
        skip,
        take: safeLimit,
        orderBy,
        include: {
          user: {
            select: {
              id: true,
              email: true,
              isActive: true,
              role: true,
            },
          },
        },
      }),

      this.prisma.admin.count({ where }),
    ]);

    return {
      meta: {
        page: safePage,
        limit: safeLimit,
        total,
        totalPage: Math.ceil(total / safeLimit),
      },
      result: admins,
    };
  }

  // get all single admin
  async getSingleAdminFromDB(id: string) {
    const result = await this.prisma.admin.findUnique({
      where: { id: id },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            isActive: true,
            role: true,
          },
        },
      },
    });
    return result;
  }

  // change admin status into db
  async changeAdminStatusIntoDB(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { isActive: true },
    });

    if (!user) {
      throw new AppError(HttpStatus.NOT_FOUND, 'Admin user not found');
    }

    await this.prisma.user.update({
      where: { id: userId },
      data: { isActive: !user.isActive },
    });

    const result = await this.prisma.admin.findFirst({
      where: { userId },
      include: {
        user: {
          select: { isActive: true },
        },
      },
    });

    return result;
  }

  //
}
