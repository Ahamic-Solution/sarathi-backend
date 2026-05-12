import {
    Body,
    Controller,
    Get,
    HttpStatus,
    Post,
    Req,
    UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth-guard';
import { RedeemGiftDto } from '../dto/redeem-gift.dto';
import { RedemptionService } from '../services/redemption.service';

@Controller('gift-redemption')
@UseGuards(JwtAuthGuard)
export class RedemptionController {
  constructor(private readonly redemptionService: RedemptionService) {}

  // REDEEM GIFT
  @Post()
  async redeemGift(@Req() req: any, @Body() dto: RedeemGiftDto) {
    const result = await this.redemptionService.redeemGift(
      req.user.userId,
      dto,
    );

    return {
      statusCode: HttpStatus.CREATED,
      message: 'Gift redeemed successfully',
      data: result,
    };
  }

  // USER REDEMPTIONS
  @Get('me')
  async getMyRedemptions(@Req() req: any) {
    const result = await this.redemptionService.getUserRedemptions(
      req.user.userId,
    );

    return {
      statusCode: HttpStatus.OK,
      message: 'My redemptions retrieved successfully',
      data: result,
    };
  }
}