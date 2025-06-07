import { inject, Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { environment } from '../../../environments/environment';
import { CommonService } from './common.service';

@Injectable({
  providedIn: 'root',
})
export class WebSocketService {
  socket!: Socket;
  commonService = inject(CommonService);

  constructor() { }

  initializeWebSocketConnection(): void {
    this.socket = io(environment.socket, {
      transports: ['websocket'],
    });

    this.socket.on('connect', () => { });

  }


  onDisconnect(callBack: (data: any) => void): void {
    this.socket.on('disconnect', callBack);
  }


  onConnectError(callBack: (data: any) => void): void {
    this.socket.on('connect_error', callBack);
  }
  sendPayload(event: string, payload: string, isRetry: boolean): void {
    this.socket.emit(event, payload, isRetry);
  }

  startTask(taskId: string, isRetry: boolean): void {
    this.sendPayload('start-task', taskId, isRetry);
  }

  onTaskStatus(callback: (data: any) => void): void {
    this.socket.on('task-status', callback);
  }

  onError(callback: (error: any) => void): void {
    this.socket.on('error', callback);
  }

  closeWebSocket(): void {
    this.socket.disconnect();
  }



}
