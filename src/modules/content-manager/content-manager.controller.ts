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
import { ContentManagerService } from './content-manager.service';
import { CreateContentManagerDto } from './dto/create-content-manager.dto';

@Controller('content-manager')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ContentManagerController {
  constructor(private readonly managerService: ContentManagerService) {}

  @Post('create')
  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  async createContentManager(@Body() dto: CreateContentManagerDto) {
    const result = await this.managerService.createContentManagerIntoDb(dto);
    return {
      statusCode: HttpStatus.CREATED,
      message: 'Content Manager created successfully',
      data: result,
    };
  }

  @Get('get-all')
  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  async getAllContentManagers(@Query() query: Record<string, unknown>) {
    const result = await this.managerService.getAllContentManagersFromDB(query);
    return {
      statusCode: HttpStatus.OK,
      message: 'Content Managers retrieved successfully',
      data: result,
    };
  }

  @Get('get-single/:id')
  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  async getSingleContentManager(@Param('id') id: string) {
    const result = await this.managerService.getSingleContentManagerFromDB(id);
    return {
      statusCode: HttpStatus.OK,
      message: 'Content Manager retrieved successfully',
      data: result,
    };
  }

  @Patch('/change-status/:id')
  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  async changeStatus(@Param('id') id: string) {
    const result =
      await this.managerService.changeContentManagerStatusIntoDB(id);
    const message = result?.user?.isActive
      ? 'Content Manager activated'
      : 'Content Manager deactivated';

    return {
      statusCode: HttpStatus.OK,
      message,
      data: result,
    };
  }
}
