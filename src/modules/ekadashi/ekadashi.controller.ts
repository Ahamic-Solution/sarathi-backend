import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { Roles } from 'src/common/decorators/roles.decorator';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth-guard';
import { RolesGuard } from 'src/common/guards/roles-guard';
import type { JwtDecodedUser } from 'src/common/interfaces/jwt-decoded-user.interface';

import { CreateEkadashiDto } from './dto/create-ekadashi.dto';
import { QueryEkadashiDto } from './dto/query-ekadashi.dto';
import { UpdateEkadashiDto } from './dto/update-ekadashi.dto';
import { EkadashiService } from './ekadashi.service';

@Controller('ekadashi')
export class EkadashiController {
  constructor(private readonly ekadashiService: EkadashiService) {}

  // CREATE =================
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.CONTENT_MANAGER)
  async create(
    @Body() dto: CreateEkadashiDto,
    @CurrentUser() currentUser: JwtDecodedUser,
  ) {
    const contentManagerId = currentUser.profileId;

    const result = await this.ekadashiService.create(contentManagerId, dto);

    return {
      statusCode: HttpStatus.CREATED,
      message: 'Ekadashi created successfully',
      data: result,
    };
  }

  // GET ALL =================
  @Get()
  async findAll(@Query() query: QueryEkadashiDto) {
    const result = await this.ekadashiService.findAll(query);

    return {
      statusCode: HttpStatus.OK,
      message: 'Ekadashis retrieved successfully',
      ...result, // meta + data
    };
  }

  // GET MY (CONTENT MANAGER) =================
  @Get('my-ekadashi')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.CONTENT_MANAGER)
  async getMyEkadashi(
    @Query() query: QueryEkadashiDto,
    @CurrentUser() currentUser: JwtDecodedUser,
  ) {
    const contentManagerId = currentUser.profileId;

    const result = await this.ekadashiService.getMy(contentManagerId, query);

    return {
      statusCode: HttpStatus.OK,
      message: 'Content manager ekadashis retrieved successfully',
      ...result,
    };
  }

  // GET SINGLE =================
  @Get(':id')
  async findOne(@Param('id') id: string) {
    const result = await this.ekadashiService.findOne(id);

    return {
      statusCode: HttpStatus.OK,
      message: 'Ekadashi retrieved successfully',
      data: result,
    };
  }

  // UPDATE =================
  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.CONTENT_MANAGER, UserRole.ADMIN)
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateEkadashiDto,
    @CurrentUser() currentUser: JwtDecodedUser,
  ) {
    const result = await this.ekadashiService.update(
      currentUser.profileId,
      id,
      dto,
    );

    return {
      statusCode: HttpStatus.OK,
      message: 'Ekadashi updated successfully',
      data: result,
    };
  }

  // DELETE =================
  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.CONTENT_MANAGER, UserRole.ADMIN)
  async remove(
    @Param('id') id: string,
    @CurrentUser() currentUser: JwtDecodedUser,
  ) {
    const result = await this.ekadashiService.remove(currentUser.profileId, id);

    return {
      statusCode: HttpStatus.OK,
      message: 'Ekadashi deleted successfully',
      data: result,
    };
  }
}
