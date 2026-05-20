// notification.controller.ts

import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Request,
  UseGuards,
} from '@nestjs/common';

import { JwtAuthGuard } from 'src/common/guards/jwt-auth-guard';

import { DeviceService, RegisterDeviceDto } from './devices/device.service';
import { NotificationQueryDto } from './dtos/notification-query.dto';
import { RemoveDeviceDto } from './dtos/remove-device.dto';
import { NotificationService } from './notification.service';

@Controller('notifications')
@UseGuards(JwtAuthGuard)
export class NotificationController {
  constructor(
    private readonly notificationService: NotificationService,
    private readonly deviceService: DeviceService,
  ) {}

  // GET /notifications?page=1&limit=20
  @Get()
  async getAll(@Request() req, @Query() query: NotificationQueryDto) {
    return this.notificationService.getUserNotifications(
      req.user.profileId,
      query,
    );
  }

  // GET /notifications/unread-count
  @Get('unread-count')
  async getUnreadCount(@Request() req) {
    return this.notificationService.getUnreadCount(req.user.profileId);
  }

  // PATCH /notifications/read-all
  @Patch('read-all')
  async markAllAsRead(@Request() req) {
    return this.notificationService.markAllAsRead(req.user.profileId);
  }

  // PATCH /notifications/:id/read
  @Patch(':id/read')
  async markAsRead(@Param('id') id: string, @Request() req) {
    return this.notificationService.markAsRead(id, req.user.profileId);
  }

  // DELETE /notifications/:id
  @Delete(':id')
  async softDelete(@Param('id') id: string, @Request() req) {
    return this.notificationService.softDelete(id, req.user.profileId);
  }

  // POST /notifications/device
  @Post('device')
  async registerDevice(
    @Request() req,
    @Body() body: Omit<RegisterDeviceDto, 'userId'>,
  ) {
    return this.deviceService.registerOrUpdate({
      ...body,
      userId: req.user.profileId,
    });
  }

  // DELETE /notifications/device
  @Delete('device')
  async removeDevice(@Request() req, @Body() dto: RemoveDeviceDto) {
    return this.deviceService.removeDevice(req.user.profileId, dto.fcmToken);
  }
}
