import { HttpStatus, Injectable } from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { AppError } from 'src/common/errors/app-error';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateAdminDto } from './dto/create-admin.dto';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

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

    try {
      const result = await this.prisma.$transaction(async (tx) => {
        const user = await tx.user.create({
          data: {
            email: dto.email,
            password: dto.password,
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
    const {
      searchTerm,
      gender,
      isActive,
      page = 1,
      limit = 10,
      sortBy,
      sortOrder,
    } = query;

    const skip = (page - 1) * limit;

    const where: any = {
      AND: [],
    };

    // Search
    if (searchTerm) {
      where.AND.push({
        OR: [
          { name: { contains: searchTerm, mode: 'insensitive' } },
          { user: { email: { contains: searchTerm, mode: 'insensitive' } } },
        ],
      });
    }

    if (gender) {
      where.AND.push({ gender });
    }

    if (isActive !== undefined) {
      where.AND.push({
        user: {
          isActive: isActive === 'true' || isActive === true,
        },
      });
    }

    const [admins, total] = await Promise.all([
      this.prisma.admin.findMany({
        where,
        skip,
        take: Number(limit),
        orderBy: sortBy
          ? {
              [sortBy]: sortOrder === 'asc' ? 'asc' : 'desc',
            }
          : { createdAt: 'desc' },
        include: {
          user: true,
        },
      }),

      this.prisma.admin.count({ where }),
    ]);

    return {
      meta: {
        page: Number(page),
        limit: Number(limit),
        total,
        totalPage: Math.ceil(total / limit),
      },
      result: admins,
    };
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
