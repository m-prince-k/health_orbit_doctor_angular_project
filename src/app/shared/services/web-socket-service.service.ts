import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';

@Injectable({
  providedIn: 'root',
})
export class WebSocketService {
   socket!: Socket;

  constructor() {}

  initializeWebSocketConnection(): void {
    this.socket = io('https://stage-api.healthorbit.ai:3000', {});
    // this.socket = io('http://stage-api.healthorbit.ai:3000',{});

    this.socket.on('connect', () => console.log('WebSocket connected.'));
    this.socket.on('disconnect', (reason) =>
      console.warn(`WebSocket disconnected: ${reason}`)
    );
    this.socket.on('connect_error', (error) =>
      console.error('WebSocket connection error:', error)
    );
  }

  sendPayload(event: string, payload: string, modalType:number): void {
    this.socket.emit(event, payload,modalType);
    // if (this.socket.connected) {
    //   console.log(`Payload sent: Event - ${event}, Data -`, payload);
    // } else {
    //   console.error('WebSocket is not connected. Cannot send payload.');
    // }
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
    console.log(this.socket.connected);
    if (this.socket.connected) {
      this.socket.disconnect();
      console.log('WebSocket connection closed.');
    }
  }


  
}
