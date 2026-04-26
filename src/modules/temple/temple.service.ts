import { HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { AppError } from 'src/common/errors/app-error';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateTempleDto } from './dto/create-temple.dto';
import { QueryTempleDto } from './dto/query-temple.dto';
import { UpdateTempleDto } from './dto/update-temple.dto';

@Injectable()
export class TempleService {
  constructor(private prisma: PrismaService) {}

  // CREATE =================
  async create(userId: string, dto: CreateTempleDto) {
    const data: any = {
      isVerified: false,
    };
    if (dto.categoryId) {
      data.category = {
        connect: { id: dto.categoryId },
      };
    }
    return this.prisma.temple.create({
      data,
    });
  }

  // GET ALL =================
  async findAll(query: QueryTempleDto) {
    const {
      search,
      categoryId,
      city,
      district,
      isVerified,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      page = 1,
      limit = 10,
    } = query;

    const skip = (page - 1) * limit;

    const where: any = {
      ...(categoryId && { categoryId }),
      ...(city && { city }),
      ...(district && { district }),
      ...(isVerified !== undefined && { isVerified }),
      ...(search && {
        OR: [
          { name: { contains: search, mode: 'insensitive' } },
          { address: { contains: search, mode: 'insensitive' } },
        ],
      }),
    };

    const [data, total] = await this.prisma.$transaction([
      this.prisma.temple.findMany({
        where,
        skip,
        take: limit,
        orderBy: {
          [sortBy]: sortOrder,
        },
        select: {
          id: true,
          name: true,
          city: true,
          district: true,
          isVerified: true,
          cover_image: true,
          latitude: true,
          longitude: true,
          category: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      }),
      this.prisma.temple.count({ where }),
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

  //  SINGLE =================
  async findOne(id: string) {
    const temple = await this.prisma.temple.findUnique({
      where: { id },
      include: {
        category: true,
        user: true,
        verifiedBy: true,
      },
    });

    if (!temple) throw new NotFoundException('Temple not found');

    return temple;
  }

  //  UPDATE =================
  async update(userId: string, id: string, dto: UpdateTempleDto) {
    const temple = await this.prisma.temple.findUnique({
      where: { id, userId },
    });
    const data: any = {};
    // relation
    if (dto.categoryId) {
      data.category = {
        connect: { id: dto.categoryId },
      };
    }
    if (!temple) throw new AppError(HttpStatus.NOT_FOUND, 'Temple not found');

    return this.prisma.temple.update({
      where: { id },
      data,
    });
  }

  //  DELETE =================
  async remove(id: string) {
    const temple = await this.prisma.temple.findUnique({
      where: { id },
    });

    if (!temple) throw new AppError(HttpStatus.NOT_FOUND, 'Temple not found');

    return this.prisma.temple.delete({ where: { id } });
  }

  // VERIFY (ADMIN) =================
  async verify(adminId: string, templeId: string) {
    const temple = await this.prisma.temple.findUnique({
      where: { id: templeId },
    });

    if (!temple) throw new AppError(HttpStatus.NOT_FOUND, 'Temple not found');

    return this.prisma.temple.update({
      where: { id: templeId },
      data: {
        isVerified: true,
        adminId,
      },
    });
  }
}
