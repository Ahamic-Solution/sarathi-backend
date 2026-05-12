import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { Roles } from 'src/common/decorators/roles.decorator';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth-guard';
import { RolesGuard } from 'src/common/guards/roles-guard';
import { CreateGiftDto } from '../dto/create-gift.dto';
import { GiftQueryDto } from '../dto/gift-query.dto';
import { UpdateGiftDto } from '../dto/update-gift.dto';
import { GiftService } from '../services/gift.service';

@Controller('gift')
@UseGuards(JwtAuthGuard, RolesGuard)
export class GiftController {
  constructor(private readonly giftService: GiftService) {}

  // CREATE GIFT
  @Post()
  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  async createGift(@Body() dto: CreateGiftDto) {
    const result = await this.giftService.createGift(dto);

    return {
      statusCode: HttpStatus.CREATED,
      message: 'Gift created successfully',
      data: result,
    };
  }

  // GET ALL GIFTS
  @Get()
  async getAllGifts(@Query() query: GiftQueryDto) {
    const result = await this.giftService.getAll(query);

    return {
      statusCode: HttpStatus.OK,
      message: 'Gifts retrieved successfully',
      data: result,
    };
  }

  // GET SINGLE GIFT
  @Get(':id')
  async getSingleGift(@Param('id') id: string) {
    const result = await this.giftService.getSingle(id);

    return {
      statusCode: HttpStatus.OK,
      message: 'Gift retrieved successfully',
      data: result,
    };
  }

  // UPDATE GIFT
  @Patch(':id')
  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  async updateGift(@Param('id') id: string, @Body() dto: UpdateGiftDto) {
    const result = await this.giftService.update(id, dto);

    return {
      statusCode: HttpStatus.OK,
      message: 'Gift updated successfully',
      data: result,
    };
  }

  // TOGGLE STATUS
  @Patch(':id/status')
  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  async toggleGiftStatus(@Param('id') id: string) {
    const result = await this.giftService.toggleStatus(id);

    return {
      statusCode: HttpStatus.OK,
      message: 'Gift status updated successfully',
      data: result,
    };
  }
}