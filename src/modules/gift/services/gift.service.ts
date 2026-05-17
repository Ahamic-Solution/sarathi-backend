import { HttpStatus, Injectable } from '@nestjs/common';
import { GiftStatus, Prisma } from '@prisma/client';
import { AppError } from 'src/common/errors/app-error';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateGiftDto } from '../dto/create-gift.dto';
import { GiftQueryDto } from '../dto/gift-query.dto';
import { UpdateGiftDto } from '../dto/update-gift.dto';

@Injectable()
export class GiftService {
  constructor(private prisma: PrismaService) {}

  async createGift(dto: CreateGiftDto) {
    const category = await this.prisma.category.findUnique({
      where: { id: dto.categoryId },
    });

    if (!category) {
      throw new AppError(HttpStatus.NOT_FOUND, 'Category not found');
    }

    return this.prisma.gift.create({
      data: dto,
    });
  }

  async getAll(query: GiftQueryDto) {
    const page = Math.max(Number(query.page) || 1, 1);
    const limit = Math.min(Math.max(Number(query.limit) || 10, 1), 100);
    const skip = (page - 1) * limit;

    const where: Prisma.GiftWhereInput = {};

    if (query.searchTerm) {
      where.OR = [
        { name: { contains: query.searchTerm, mode: 'insensitive' } },
        { nameBn: { contains: query.searchTerm, mode: 'insensitive' } },
      ];
    }

    if (query.status) where.status = query.status as GiftStatus;
    if (query.category) where.categoryId = query.category as string;

    const [data, total] = await Promise.all([
      this.prisma.gift.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          name: true,
          nameBn: true,
          imageUrl: true,
          pointsRequired: true,
          status: true,
          categoryId: true,
        },
      }),
      this.prisma.gift.count({ where }),
    ]);

    return {
      meta: {
        page,
        limit,
        total,
        totalPage: Math.ceil(total / limit),
      },
      data,
    };
  }

  async getSingle(id: string) {
    const gift = await this.prisma.gift.findUnique({ where: { id } });

    if (!gift) {
      throw new AppError(HttpStatus.NOT_FOUND, 'Gift not found');
    }

    return gift;
  }

  async update(id: string, dto: UpdateGiftDto) {
    const gift = await this.prisma.gift.findUnique({ where: { id } });

    if (!gift) {
      throw new AppError(HttpStatus.NOT_FOUND, 'Gift not found');
    }

    if (dto.categoryId) {
      const category = await this.prisma.category.findUnique({
        where: { id: dto.categoryId },
      });

      if (!category) {
        throw new AppError(HttpStatus.NOT_FOUND, 'Category not found');
      }
    }

    return this.prisma.gift.update({
      where: { id },
      data: dto,
    });
  }

  async toggleStatus(id: string) {
    const gift = await this.prisma.gift.findUnique({
      where: { id },
      select: { status: true },
    });

    if (!gift) {
      throw new AppError(HttpStatus.NOT_FOUND, 'Gift not found');
    }

    const newStatus = gift.status === 'AVAILABLE' ? 'UNAVAILABLE' : 'AVAILABLE';

    return this.prisma.gift.update({
      where: { id },
      data: { status: newStatus },
    });
  }
}
