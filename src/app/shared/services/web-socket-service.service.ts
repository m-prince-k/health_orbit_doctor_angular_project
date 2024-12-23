import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';

@Injectable({
  providedIn: 'root'
})
export class WebSocketServiceService {
  private socket: Socket;

  constructor() {
    this.socket = io('http://localhost:3000');
  }

  startTask(taskId: string): void {
    this.socket.emit('start-task', taskId);
  }
  onTaskStatus(callback: (data: any) => void): void {
    this.socket.on('task-status', callback);
  }
  onError(callback: (error: any) => void): void {
    this.socket.on('error', callback);
  }
  closeWebSocket(): void {
    if (this.socket) {
      this.socket.disconnect();
      console.log('WebSocket connection closed.');
    }
  }
}
