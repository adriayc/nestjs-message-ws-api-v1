import {
  OnGatewayConnection,
  OnGatewayDisconnect,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

import { MessageWsService } from './message-ws.service';

@WebSocketGateway({ cors: true }) // Socket
export class MessageWsGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer() wss: Server;

  constructor(private readonly messageWsService: MessageWsService) {}

  handleConnection(client: Socket, ...args: any[]) {
    // console.log('Cliente conectado:', client.id);
    this.messageWsService.registerClient(client);

    // Emitir un mensaje desde el server
    this.wss.emit(
      'client-updated',
      this.messageWsService.getConnectedClients(),
    );
  }

  handleDisconnect(client: Socket) {
    // console.log('Cliente desconectado:', client.id);
    this.messageWsService.removeClient(client.id);

    // Emitir un mensaje desde el server
    this.wss.emit(
      'client-updated',
      this.messageWsService.getConnectedClients(),
    );
  }
}
