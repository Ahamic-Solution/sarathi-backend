import { HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { CategoryType, UserRole } from '@prisma/client';
import { AppError } from 'src/common/errors/app-error';
import { JwtDecodedUser } from 'src/common/interfaces/jwt-decoded-user.interface';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateBookDto } from '../dto/create-book.dto';
import { QueryBookDto } from '../dto/query.book.dto';
import { UpdateBookDto } from '../dto/update-book.dto';

@Injectable()
export class BookService {
  constructor(private prisma: PrismaService) {}

  // CREATE
  async create(contentManagerId: string, dto: CreateBookDto) {
    const category = await this.prisma.category.findFirst({
      where: { id: dto.categoryId, type: CategoryType.BOOK },
    });
    if (!category) {
      throw new AppError(HttpStatus.NOT_FOUND, 'Category not found');
    }
    return this.prisma.book.create({
      data: {
        contentManagerId,
        ...dto,
      },
    });
  }

  // GET ALL
  async findAll(query: QueryBookDto) {
    const {
      searchTerm,
      categoryId,
      isActive,
      isFeatured,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      page = 1,
      limit = 10,
    } = query;
    const baseWhere = {
      status: 'PUBLISHED',
      isActive: true,
      deletedAt: null,
    };
    const skip = (page - 1) * limit;

    // Dynamic WHERE
    const where: any = {
      ...baseWhere,
      ...(categoryId && { categoryId }),
      ...(isFeatured !== undefined && { isFeatured }),
      ...(searchTerm && {
        OR: [
          { title: { contains: searchTerm, mode: 'insensitive' } },
          { author: { contains: searchTerm, mode: 'insensitive' } },
        ],
      }),
    };

    let orderBy: any = [];

    if (query.sort === 'latest') {
      orderBy = [{ createdAt: 'desc' }];
    } else if (query.sort === 'popular') {
      orderBy = [{ viewCount: 'desc' }];
    } else {
      // DEFAULT FEED (important)
      orderBy = [
        { isFeatured: 'desc' },
        { viewCount: 'desc' },
        { createdAt: 'desc' },
      ];
    }

    // Transaction
    const [data, total] = await this.prisma.$transaction([
      this.prisma.book.findMany({
        where,
        skip,
        take: limit,
        orderBy,
        select: {
          id: true,
          title: true,
          author: true,
          coverImage: true,
          pdfUrl: true,
          isActive: true,
          isFeatured: true,
          status: true,
          viewCount: true,
          createdAt: true,
          category: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      }),

      this.prisma.book.count({ where }),
    ]);

    return {
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
      data,
    };
  }

  // GET ALL
  async getContentManagerBooks(contentManagerId: string, query: QueryBookDto) {
    const {
      searchTerm,
      categoryId,
      isActive,
      isFeatured,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      page = 1,
      limit = 10,
    } = query;

    const skip = (page - 1) * limit;

    // Dynamic WHERE
    const where: any = {
      contentManagerId: contentManagerId,
      ...(categoryId && { categoryId }),
      ...(isActive !== undefined && { isActive }),
      ...(isFeatured !== undefined && { isFeatured }),
      ...(searchTerm && {
        OR: [
          { title: { contains: searchTerm, mode: 'insensitive' } },
          { author: { contains: searchTerm, mode: 'insensitive' } },
        ],
      }),
    };

    // Transaction
    const [data, total] = await this.prisma.$transaction([
      this.prisma.book.findMany({
        where,
        skip,
        take: limit,
        orderBy: {
          [sortBy]: sortOrder,
        },
        select: {
          id: true,
          title: true,
          author: true,
          coverImage: true,
          isActive: true,
          isFeatured: true,
          createdAt: true,
          category: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      }),

      this.prisma.book.count({ where }),
    ]);

    return {
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
      data,
    };
  }

  //  GET SINGLE
  async findOne(currentUser: JwtDecodedUser, id: string) {
    if (currentUser.role == UserRole.USER) {
      const book = await this.prisma.book.findUnique({
        where: { id },
        select: {
          id: true,
          title: true,
          author: true,
          description: true,
          pdfUrl: true,
          coverImage: true,
          createdAt: true,
          category: {
            select: {
              name: true,
              icon: true,
              id: true,
            },
          },
        },
      });

      if (!book) {
        throw new NotFoundException('Book not found');
      }

      return book;
    } else {
      const book = await this.prisma.book.findUnique({
        where: { id },
        include: {
          category: {
            select: {
              name: true,
              icon: true,
            },
          },
          contentManager: {
            select: {
              name: true,
              profile_image: true,
              email: true,
            },
          },
        },
      });

      if (!book) {
        throw new NotFoundException('Book not found');
      }

      return book;
    }
  }

  //  UPDATE
  async update(contentManagerId: string, id: string, dto: UpdateBookDto) {
    await this.ensureExists(contentManagerId, id);

    return this.prisma.book.update({
      where: { id },
      data: dto,
    });
  }

  // DELETE (Soft delete recommended)
  async remove(contentManagerId: string, id: string) {
    await this.ensureExists(contentManagerId, id);

    return this.prisma.book.update({
      where: { id },
      data: {
        isActive: false,
      },
    });
  }

  // INTERNAL HELPER
  private async ensureExists(contentManagerId: string, id: string) {
    const exists = await this.prisma.book.findUnique({
      where: { id, contentManagerId },
      select: { id: true },
    });

    if (!exists) {
      throw new AppError(404, 'Book not found');
    }
  }
}
