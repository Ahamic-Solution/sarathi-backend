import { Module } from '@nestjs/common';
import { PushService } from './channels/push/push.service';
import { SocketGateway } from './channels/socket/socket.gateway';
import { SocketService } from './channels/socket/socket.service';
import { NotificationListener } from './listener/notification.listener';
import { NotificationService } from './notification.service';

@Module({
  providers: [
    NotificationService,
    NotificationListener,
    SocketGateway,
    SocketService,
    PushService,
  ],
  exports: [NotificationService],
})
export class NotificationModule {}
