import { BullModule } from '@nestjs/bull';
import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PrismaModule } from 'src/prisma/prisma.module';
import { PushService } from './channels/push/push.service';
import { SocketGateway } from './channels/socket/socket.gateway';
import { SocketService } from './channels/socket/socket.service';
import { DeviceService } from './devices/device.service';
import { NotificationDispatcher } from './dispatcher/notification.dispatcher';
import { NotificationListener } from './listener/notification.listener';
import { NotificationService } from './notification.service';
import { NotificationScheduler } from './scheduler/notification.scheduler';

// Import all handlers
import { EkadashiReminderHandler } from './handlers/ekadashi/ekadashi-reminder.handler';
import { NotificationController } from './noficiation.controller';

@Module({
  imports: [
    PrismaModule,
    JwtModule,
    BullModule.registerQueue({ name: 'notifications' }), // for scheduling
  ],
  controllers: [NotificationController],
  providers: [
    NotificationService,
    NotificationListener,
    NotificationDispatcher,
    SocketGateway,
    SocketService,
    PushService,
    DeviceService,
    NotificationScheduler,
    // Handlers — injectable so they can use DI
    EkadashiReminderHandler,
  ],
  exports: [NotificationService, DeviceService],
})
export class NotificationModule {}
