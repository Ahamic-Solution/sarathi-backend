import { HttpStatus, Injectable } from '@nestjs/common';
import { CategoryType, Prisma } from '@prisma/client';
import { AppError } from 'src/common/errors/app-error';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoryService {
  constructor(private prisma: PrismaService) {}

  // CREATE
  async createCategoryIntoDB(dto: CreateCategoryDto) {
    const isExist = await this.prisma.category.findFirst({
      where: {
        name: dto.name,
        type: dto.type,
      },
    });

    if (isExist) {
      throw new AppError(HttpStatus.BAD_REQUEST, 'Category already exists');
    }

    // Optional parent validation
    if (dto.parentId) {
      const parent = await this.prisma.category.findUnique({
        where: { id: dto.parentId },
      });

      if (!parent) {
        throw new AppError(HttpStatus.NOT_FOUND, 'Parent category not found');
      }
    }

    return await this.prisma.category.create({
      data: dto,
    });
  }

  // GET ALL
  async getAllCategoriesFromDB(query: Record<string, any>) {
    const safePage = Math.max(Number(query.page) || 1, 1);
    const safeLimit = Math.min(Math.max(Number(query.limit) || 10, 1), 100);
    const skip = (safePage - 1) * safeLimit;

    const searchTerm = query.searchTerm?.trim();
    const type = query.type as CategoryType;
    const sortBy = query.sortBy;
    const sortOrder: Prisma.SortOrder =
      query.sortOrder === 'asc' ? 'asc' : 'desc';

    const where: Prisma.CategoryWhereInput = {};

    // search
    if (searchTerm) {
      where.OR = [
        { name: { contains: searchTerm, mode: 'insensitive' } },
        { description: { contains: searchTerm, mode: 'insensitive' } },
      ];
    }

    // filter
    if (type) where.type = type;

    if (query.isActive !== undefined) {
      where.isActive = query.isActive === 'true' || query.isActive === true;
    }

    if (query.parentId) {
      where.parentId = query.parentId;
    }

    const [categories, total] = await Promise.all([
      this.prisma.category.findMany({
        where,
        skip,
        take: safeLimit,
        orderBy: sortBy ? { [sortBy]: sortOrder } : { createdAt: 'desc' },
        select: {
          name: true,
          type: true,
          icon: true,
          id: true,
        },
      }),
      this.prisma.category.count({ where }),
    ]);

    return {
      meta: {
        page: safePage,
        limit: safeLimit,
        total,
        totalPage: Math.ceil(total / safeLimit),
      },
      result: categories,
    };
  }

  // GET SINGLE
  async getSingleCategoryFromDB(id: string) {
    const category = await this.prisma.category.findUnique({
      where: { id },
    });

    if (!category) {
      throw new AppError(HttpStatus.NOT_FOUND, 'Category not found');
    }

    return category;
  }

  // UPDATE
  async updateCategoryIntoDB(id: string, dto: UpdateCategoryDto) {
    const exists = await this.prisma.category.findUnique({
      where: { id },
    });

    if (!exists) {
      throw new AppError(HttpStatus.NOT_FOUND, 'Category not found');
    }

    if (dto.parentId) {
      const parent = await this.prisma.category.findUnique({
        where: { id: dto.parentId },
      });

      if (!parent) {
        throw new AppError(HttpStatus.NOT_FOUND, 'Parent category not found');
      }
    }

    return await this.prisma.category.update({
      where: { id },
      data: dto,
    });
  }

  // CHANGE STATUS
  async changeCategoryStatusIntoDB(id: string) {
    const category = await this.prisma.category.findUnique({
      where: { id },
      select: { isActive: true },
    });

    if (!category) {
      throw new AppError(HttpStatus.NOT_FOUND, 'Category not found');
    }

    return await this.prisma.category.update({
      where: { id },
      data: { isActive: !category.isActive },
    });
  }
}
