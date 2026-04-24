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
import { CreateTempleDto } from './dto/create-temple.dto';
import { QueryTempleDto } from './dto/query-temple.dto';
import { UpdateTempleDto } from './dto/update-temple.dto';
import { TempleService } from './temple.service';

@Controller('temples')
export class TempleController {
  constructor(private readonly templeService: TempleService) {}

  //CREATE TEMPLE =================
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.USER)
  async create(
    @Body() dto: CreateTempleDto,
    @CurrentUser() currentUser: JwtDecodedUser,
  ) {
    const userId = currentUser.profileId;

    const result = await this.templeService.create(userId, dto);

    return {
      statusCode: HttpStatus.CREATED,
      message: 'Temple created successfully (pending verification)',
      data: result,
    };
  }

  //  GET ALL TEMPLES =================
  @Get()
  async findAll(@Query() query: QueryTempleDto) {
    const result = await this.templeService.findAll(query);

    return {
      statusCode: HttpStatus.OK,
      message: 'Temples retrieved successfully',
      ...result,
    };
  }

  // GET SINGLE TEMPLE =================
  @Get(':id')
  async findOne(@Param('id') id: string) {
    const result = await this.templeService.findOne(id);

    return {
      statusCode: HttpStatus.OK,
      message: 'Temple retrieved successfully',
      data: result,
    };
  }

  // UPDATE TEMPLE =================
  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.USER)
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateTempleDto,
    @CurrentUser() currentUser: JwtDecodedUser,
  ) {
    const userId = currentUser.profileId;

    const result = await this.templeService.update(userId, id, dto);

    return {
      statusCode: HttpStatus.OK,
      message: 'Temple updated successfully (re-verification required)',
      data: result,
    };
  }

  // DELETE TEMPLE =================
  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  async remove(@Param('id') id: string) {
    const result = await this.templeService.remove(id);

    return {
      statusCode: HttpStatus.OK,
      message: 'Temple deleted successfully',
      data: result,
    };
  }

  //VERIFY TEMPLE (ADMIN ONLY) =================
  @Patch('verify/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  async verify(
    @Param('id') templeId: string,
    @CurrentUser() currentUser: JwtDecodedUser,
  ) {
    const adminId = currentUser.profileId;

    const result = await this.templeService.verify(adminId, templeId);

    return {
      statusCode: HttpStatus.OK,
      message: 'Temple verified successfully',
      data: result,
    };
  }
}
