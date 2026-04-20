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
import { AdminService } from './admin.service';
import { CreateAdminDto } from './dto/create-admin.dto';

@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  // create admin ====================>
  @Post('create')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN)
  async createAdmin(@Body() dto: CreateAdminDto) {
    const result = await this.adminService.createAdminIntoDb(dto);
    return {
      statusCode: HttpStatus.CREATED,
      message: 'Admin created successfully',
      data: result,
    };
  }

  // get all admin ==========================>
  @Get('get-all')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN)
  async getAllAdmin(@Query() query: Record<string, unknown>) {
    const result = await this.adminService.getAllAdminFromDB(query);
    return {
      statusCode: HttpStatus.OK,
      message: 'All admin retrieved successfully',
      data: result,
    };
  }

  @Get('get-single/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN)
  async getSingleAdmin(@Param('id') id: string) {
    const result = await this.adminService.getSingleAdminFromDB(id);
    return {
      statusCode: HttpStatus.OK,
      message: 'Admin data retrieved successfully',
      data: result,
    };
  }
  // change admin status ===================================>
  @Patch('/change-status/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.SUPER_ADMIN)
  async changeAdminStatus(@Param('id') id: string) {
    const result = await this.adminService.changeAdminStatusIntoDB(id);
    const isActive = result?.user?.isActive;

    const message = isActive
      ? 'Admin activated successfully'
      : 'Admin deactivated successfully';

    return {
      statusCode: HttpStatus.OK,
      message,
      data: result,
    };
  }
}
