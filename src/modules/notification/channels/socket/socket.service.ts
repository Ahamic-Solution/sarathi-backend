import { Injectable } from '@nestjs/common';
import { SocketGateway } from './socket.gateway';

@Injectable()
export class SocketService {
  constructor(private gateway: SocketGateway) {}

  isUserOnline(userId: string): boolean {
    return this.gateway.onlineUsers.has(userId);
  }

  sendToUser(userId: string, payload: any) {
    const socketId = this.gateway.onlineUsers.get(userId);
    if (!socketId) return;
    this.gateway.server.to(socketId).emit('notification', payload);
  }
}
