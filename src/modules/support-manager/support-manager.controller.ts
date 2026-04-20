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
import { CreateSupportManagerDto } from './dto/create-support-manager.dto';
import { SupportManagerService } from './support-manager.service';

@Controller('support-manager')
@UseGuards(JwtAuthGuard, RolesGuard)
export class SupportManagerController {
  constructor(private readonly managerService: SupportManagerService) {}

  @Post('create')
  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  async createSupportManager(@Body() dto: CreateSupportManagerDto) {
    const result = await this.managerService.createSupportManagerIntoDb(dto);
    return {
      statusCode: HttpStatus.CREATED,
      message: 'Support Manager created successfully',
      data: result,
    };
  }

  @Get('get-all')
  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  async getAllSupportManagers(@Query() query: Record<string, unknown>) {
    const result = await this.managerService.getAllSupportManagersFromDB(query);
    return {
      statusCode: HttpStatus.OK,
      message: 'Support Managers retrieved successfully',
      data: result,
    };
  }

  @Get('get-single/:id')
  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  async getSingleSupportManager(@Param('id') id: string) {
    const result = await this.managerService.getSingleSupportManagerFromDB(id);
    return {
      statusCode: HttpStatus.OK,
      message: 'Support Manager retrieved successfully',
      data: result,
    };
  }

  @Patch('/change-status/:id')
  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  async changeStatus(@Param('id') id: string) {
    const result =
      await this.managerService.changeSupportManagerStatusIntoDB(id);
    const message = result?.user?.isActive
      ? 'Support Manager activated'
      : 'Support Manager deactivated';

    return {
      statusCode: HttpStatus.OK,
      message,
      data: result,
    };
  }
}
