import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { Roles } from 'src/common/decorators/roles.decorator';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth-guard';
import { RolesGuard } from 'src/common/guards/roles-guard';
import { ChangeStatusDto } from '../dto/chnage-status.dto';
import { RedeemGiftDto } from '../dto/redeem-gift.dto';
import { RedemptionService } from '../services/redemption.service';

@Controller('gift-redemption')
@UseGuards(JwtAuthGuard)
export class RedemptionController {
  constructor(private readonly redemptionService: RedemptionService) {}

  // USER: REDEEM GIFT
  @Post()
  async redeemGift(@Req() req: any, @Body() dto: RedeemGiftDto) {
    console.log('Req user', req.user);
    const result = await this.redemptionService.redeemGift(
      req.user.profileId,
      dto,
    );

    return {
      statusCode: HttpStatus.CREATED,
      message: 'Gift redeemed successfully',
      data: result,
    };
  }

  // USER: MY REDEMPTIONS
  @Get('me')
  async getMyRedemptions(@Req() req: any) {
    const result = await this.redemptionService.getUserRedemptions(
      req.user.userId,
      req.query,
    );

    return {
      statusCode: HttpStatus.OK,
      message: 'My redemptions retrieved successfully',
      data: result,
    };
  }

  // ADMIN: GET ALL REDEMPTIONS
  @Get('all')
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN)
  async getAllRedemptions(@Query() query: any) {
    const result = await this.redemptionService.getAllRedemptions(query);

    return {
      statusCode: HttpStatus.OK,
      message: 'All redemptions retrieved successfully',
      data: result,
    };
  }

  // ADMIN: GET SINGLE REDEMPTION
  @Get(':id')
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.USER)
  async getSingleRedemption(@Param('id') id: string) {
    const result = await this.redemptionService.getSingleRedemption(id);

    return {
      statusCode: HttpStatus.OK,
      message: 'Redemption retrieved successfully',
      data: result,
    };
  }

  // ADMIN: UPDATE REDEMPTION (delivery info etc)
  @Patch(':id')
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN)
  async updateRedemption(@Param('id') id: string, @Body() dto: any) {
    const result = await this.redemptionService.updateRedemption(id, dto);

    return {
      statusCode: HttpStatus.OK,
      message: 'Redemption updated successfully',
      data: result,
    };
  }

  // ADMIN: UPDATE STATUS ONLY
  @Patch(':id/status')
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN)
  async updateStatus(@Param('id') id: string, @Body() body: ChangeStatusDto) {
    const result = await this.redemptionService.updateRedemptionStatus(
      id,
      body.status,
    );

    return {
      statusCode: HttpStatus.OK,
      message: 'Redemption status updated successfully',
      data: result,
    };
  }
}
