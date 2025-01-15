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
    this.socket = io(environment.socket, {});

    this.socket.on('connect', () => { });

  }


  onDisconnect(callBack: (data: any) => void): void {
    this.socket.on('disconnect', callBack);
  }


  onConnectError(callBack: (data: any) => void): void {
    this.socket.on('connect_error', callBack);
  }
  sendPayload(event: string, payload: string, modalType: number): void {
    this.socket.emit(event, payload, modalType);
  }

  startTask(taskId: string, modalType: number): void {
    this.sendPayload('start-task', taskId, modalType);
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
