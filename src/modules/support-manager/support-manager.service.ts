import { HttpStatus, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { Prisma, UserRole } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { AppError } from 'src/common/errors/app-error';
import { PrismaService } from 'src/prisma/prisma.service';
import { EMAIL_EVENTS } from '../email/constant/event.constants';
import { CreateSupportManagerDto } from './dto/create-support-manager.dto';

@Injectable()
export class SupportManagerService {
  constructor(
    private prisma: PrismaService,
    private config: ConfigService,
    private eventEmitter: EventEmitter2,
  ) {}

  async createSupportManagerIntoDb(dto: CreateSupportManagerDto) {
    const { password, confirmPassword, ...managerData } = dto;

    if (password !== confirmPassword) {
      throw new AppError(HttpStatus.BAD_REQUEST, 'Passwords do not match');
    }

    const isExists = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (isExists) {
      throw new AppError(HttpStatus.BAD_REQUEST, 'Email already exists');
    }

    const hashedPassword = await bcrypt.hash(
      password,
      Number(this.config.get('bcryptSaltRounds')),
    );

    try {
      return await this.prisma.$transaction(async (tx) => {
        const user = await tx.user.create({
          data: {
            email: dto.email,
            password: hashedPassword,
            role: UserRole.SUPPORT_MANAGER,
            isVerified: true,
          },
        });

        const manager = await tx.supportManager.create({
          data: {
            ...managerData,
            userId: user.id,
          },
        });

        await tx.user.update({
          where: { id: user.id },
          data: { profileId: manager.id },
        });

        this.eventEmitter.emit(EMAIL_EVENTS.SUPPORT_MANAGER_CREATED, {
          name: manager.name,
          email: manager.email,
          password: password,
        });

        return manager;
      });
    } catch (error) {
      throw new AppError(
        HttpStatus.INTERNAL_SERVER_ERROR,
        'Transaction failed',
      );
    }
  }

  async getAllSupportManagersFromDB(query: Record<string, any>) {
    const safePage = Math.max(Number(query.page) || 1, 1);
    const safeLimit = Math.min(Math.max(Number(query.limit) || 10, 1), 100);
    const skip = (safePage - 1) * safeLimit;

    const searchTerm = query.searchTerm?.trim();
    const gender = query.gender;
    const sortBy = query.sortBy;
    const sortOrder: Prisma.SortOrder =
      query.sortOrder === 'asc' ? 'asc' : 'desc';

    const where: Prisma.SupportManagerWhereInput = {};

    if (searchTerm) {
      where.OR = [
        { name: { contains: searchTerm, mode: 'insensitive' } },
        { user: { email: { contains: searchTerm, mode: 'insensitive' } } },
      ];
    }

    if (gender) where.gender = gender;

    if (query.isActive !== undefined) {
      const isActive = query.isActive === 'true' || query.isActive === true;
      where.user = { isActive };
    }

    const [managers, total] = await Promise.all([
      this.prisma.supportManager.findMany({
        where,
        skip,
        take: safeLimit,
        orderBy: sortBy ? { [sortBy]: sortOrder } : { createdAt: 'desc' },
        include: {
          user: {
            select: { id: true, email: true, isActive: true, role: true },
          },
        },
      }),
      this.prisma.supportManager.count({ where }),
    ]);

    return {
      meta: {
        page: safePage,
        limit: safeLimit,
        total,
        totalPage: Math.ceil(total / safeLimit),
      },
      result: managers,
    };
  }

  async getSingleSupportManagerFromDB(id: string) {
    return await this.prisma.supportManager.findUnique({
      where: { id },
      include: {
        user: { select: { id: true, email: true, isActive: true, role: true } },
      },
    });
  }

  async changeSupportManagerStatusIntoDB(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { isActive: true },
    });

    if (!user) throw new AppError(HttpStatus.NOT_FOUND, 'User not found');

    await this.prisma.user.update({
      where: { id: userId },
      data: { isActive: !user.isActive },
    });

    return await this.prisma.supportManager.findFirst({
      where: { userId },
      include: { user: { select: { isActive: true } } },
    });
  }
}
