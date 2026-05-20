import { HttpStatus, Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { GiftRedemptionStatus } from '@prisma/client';
import { AppError } from 'src/common/errors/app-error';
import { NOTIFICATION_EVENTS } from 'src/modules/notification/constants/notification.constant';
import { PrismaService } from 'src/prisma/prisma.service';
import { RedeemGiftDto } from '../dto/redeem-gift.dto';

@Injectable()
export class RedemptionService {
  constructor(
    private prisma: PrismaService,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  // USER: REDEEM GIFT
  async redeemGift(userId: string, dto: RedeemGiftDto) {
    return this.prisma.$transaction(async (tx) => {
      const gift = await tx.gift.findUnique({
        where: { id: dto.giftId },
      });

      if (!gift) {
        throw new AppError(HttpStatus.NOT_FOUND, 'Gift not found');
      }

      if (gift.status !== 'AVAILABLE') {
        throw new AppError(HttpStatus.BAD_REQUEST, 'Gift not available');
      }

      if (gift.stock <= 0) {
        throw new AppError(HttpStatus.BAD_REQUEST, 'Out of stock');
      }

      const redemption = await tx.giftRedemption.create({
        data: {
          userId,
          giftId: dto.giftId,
          pointsSpent: gift.pointsRequired,
          status: GiftRedemptionStatus.PENDING,

          deliveryFirstName: dto.deliveryFirstName,
          deliveryLastName: dto.deliveryLastName,
          deliveryAddress: dto.deliveryAddress,
          deliveryThana: dto.deliveryThana,
          deliveryDistrict: dto.deliveryDistrict,
          deliveryPhone: dto.deliveryPhone,
          deliveryEmail: dto.deliveryEmail,
          deliveryComment: dto.deliveryComment,
        },
      });

      await tx.gift.update({
        where: { id: gift.id },
        data: {
          stock: gift.stock - 1,
          status: gift.stock - 1 === 0 ? 'OUT_OF_STOCK' : 'AVAILABLE',
        },
      });
      // send notification event
      this.eventEmitter.emit(NOTIFICATION_EVENTS.GIFT_REDEEMED, {
        userId: userId,
        redemptionId: redemption.id,
        giftId: redemption.giftId,
        giftName: gift.name,
        pointsUsed: redemption.pointsSpent,
      });

      return redemption;
    });
  }

  // USER: MY REDEMPTIONS
  async getUserRedemptions(userId: string, query: any) {
    const page = Math.max(Number(query.page) || 1, 1);
    const limit = Math.min(Math.max(Number(query.limit) || 10, 1), 100);

    const skip = (page - 1) * limit;

    const where: any = {
      userId,
    };

    // FILTER BY STATUS
    if (query.status) {
      where.status = query.status;
    }

    // SEARCH BY GIFT NAME
    if (query.search) {
      where.gift = {
        name: {
          contains: query.search,
          mode: 'insensitive',
        },
      };
    }

    const [data, total] = await Promise.all([
      this.prisma.giftRedemption.findMany({
        where,
        skip,
        take: limit,

        select: {
          id: true,
          pointsSpent: true,
          status: true,
          createdAt: true,

          gift: {
            select: {
              id: true,
              name: true,
              description: true,
              imageUrl: true,
            },
          },
        },

        orderBy: {
          createdAt: 'desc',
        },
      }),

      this.prisma.giftRedemption.count({
        where,
      }),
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

  // ADMIN: GET ALL REDEMPTIONS
  async getAllRedemptions(query: any) {
    const page = Math.max(Number(query.page) || 1, 1);
    const limit = Math.min(Math.max(Number(query.limit) || 10, 1), 100);
    const skip = (page - 1) * limit;

    const where: any = {};

    if (query.status) {
      where.status = query.status;
    }

    if (query.userId) {
      where.userId = query.userId;
    }

    const [data, total] = await Promise.all([
      this.prisma.giftRedemption.findMany({
        where,
        skip,
        take: limit,

        select: {
          id: true,
          pointsSpent: true,
          status: true,
          createdAt: true,
          gift: {
            select: {
              id: true,
              name: true,
              description: true,
              imageUrl: true,
            },
          },
          user: {
            select: {
              id: true,
              name: true,
              profile_image: true,
            },
          },
        },

        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.giftRedemption.count({ where }),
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

  // ADMIN: GET SINGLE
  async getSingleRedemption(id: string) {
    const redemption = await this.prisma.giftRedemption.findUnique({
      where: { id },
      include: {
        gift: {
          select: {
            id: true,
            name: true,
            description: true,
            pointsRequired: true,
            imageUrl: true,
          },
        },
        user: { select: { id: true, name: true, profile_image: true } },
      },
    });

    if (!redemption) {
      throw new AppError(HttpStatus.NOT_FOUND, 'Redemption not found');
    }

    return redemption;
  }

  // ADMIN: UPDATE REDEMPTION
  async updateRedemption(id: string, dto: any) {
    const exists = await this.prisma.giftRedemption.findUnique({
      where: { id },
    });

    if (!exists) {
      throw new AppError(HttpStatus.NOT_FOUND, 'Redemption not found');
    }

    return this.prisma.giftRedemption.update({
      where: { id },
      data: dto,
    });
  }

  // ADMIN: UPDATE STATUS
  async updateRedemptionStatus(id: string, status: GiftRedemptionStatus) {
    const redemption = await this.prisma.giftRedemption.findUnique({
      where: { id },
    });

    if (!redemption) {
      throw new AppError(HttpStatus.NOT_FOUND, 'Redemption not found');
    }

    return this.prisma.giftRedemption.update({
      where: { id },
      data: { status },
    });
  }
}
