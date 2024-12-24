import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';

@Injectable({
  providedIn: 'root'
})
export class WebSocketServiceService {
  private socket: Socket;

  constructor() {
    this.socket = io('https://stage-api.healthorbit.ai:3000/socket');
  }

  startTask(taskId: string): void {
    this.socket.emit('start-task', taskId);
  }
  onTaskStatus(callback: (data: any) => void): void {
    this.socket.on('start-task', callback);
  }
  onError(callback: (error: any) => void): void {
    this.socket.on('error', callback);
  }
  closeWebSocket(): void {
      this.socket.disconnect();
      console.log('WebSocket connection closed.');
  }
}
