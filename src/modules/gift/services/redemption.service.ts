import { HttpStatus, Injectable } from '@nestjs/common';
import { GiftRedemptionStatus } from '@prisma/client';
import { AppError } from 'src/common/errors/app-error';
import { PrismaService } from 'src/prisma/prisma.service';
import { RedeemGiftDto } from '../dto/redeem-gift.dto';

@Injectable()
export class RedemptionService {
  constructor(private prisma: PrismaService) {}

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

      // TODO: check user points (from your wallet/points system)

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

      return redemption;
    });
  }

  async getUserRedemptions(userId: string) {
    return this.prisma.giftRedemption.findMany({
      where: { userId },
      include: { gift: true },
      orderBy: { createdAt: 'desc' },
    });
  }
}