import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class WebSocketService {
   socket!: Socket;

  constructor() {}

  initializeWebSocketConnection(): void {
    this.socket = io(environment.socket, {});
    // this.socket = io('http://stage-api.healthorbit.ai:3000',{});

    this.socket.on('connect', () =>{});
    this.socket.on('disconnect', (reason) =>
      console.warn(`WebSocket disconnected: ${reason}`)
    );
    this.socket.on('connect_error', (error) =>
      console.error('WebSocket connection error:', error)
    );
  }

  sendPayload(event: string, payload: string, modalType:number): void {
    this.socket.emit(event, payload,modalType);
  }

  startTask(taskId: string, modalType:number): void {
    this.sendPayload('start-task', taskId,modalType);
  }

  onTaskStatus(callback: (data: any) => void): void {
    this.socket.on('task-status', callback);
  }

  onError(callback: (error: any) => void): void {
    this.socket.on('error', callback);
  }

  closeWebSocket(): void {
    if (this.socket.connected) {
      this.socket.disconnect();
    }
  }


  
}
