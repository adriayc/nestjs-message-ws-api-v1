import {
  OnGatewayConnection,
  OnGatewayDisconnect,
  WebSocketGateway,
} from '@nestjs/websockets';
import { Socket } from 'socket.io';

import { MessageWsService } from './message-ws.service';

@WebSocketGateway({ cors: true }) // Socket
export class MessageWsGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  constructor(private readonly messageWsService: MessageWsService) {}

  handleConnection(client: Socket, ...args: any[]) {
    // console.log('Cliente conectado:', client.id);
    this.messageWsService.registerClient(client);

    console.log({ connectados: this.messageWsService.getConnectedClients() });
  }

  handleDisconnect(client: Socket) {
    // console.log('Cliente desconectado:', client.id);
    this.messageWsService.removeClient(client.id);

    console.log({ connectados: this.messageWsService.getConnectedClients() });
  }
}
