import { Injectable } from '@nestjs/common';
import { SocketGateway } from './socket.gateway';

@Injectable()
export class SocketService {
  constructor(private gateway: SocketGateway) {}

  isUserOnline(userId: string): boolean {
    const sockets = this.gateway.onlineUsers.get(userId);
    return !!sockets && sockets.size > 0;
  }

  sendToUser(userId: string, payload: any): boolean {
    const socketIds = this.gateway.onlineUsers.get(userId);
    if (!socketIds || socketIds.size === 0) return false;

    for (const socketId of socketIds) {
      this.gateway.server.to(socketId).emit('notification', payload);
    }
    return true;
  }
}
