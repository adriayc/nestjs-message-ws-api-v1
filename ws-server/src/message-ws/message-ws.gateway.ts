import {
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { JwtService } from '@nestjs/jwt';
import { Server, Socket } from 'socket.io';

import { MessageWsService } from './message-ws.service';
import { NewMessageDto } from './dtos/new-message.dto';
import { JwtPayload } from '@/auth/interfaces';

@WebSocketGateway({ cors: true }) // Socket
export class MessageWsGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer() wss: Server;

  constructor(
    private readonly messageWsService: MessageWsService,

    private readonly jwtService: JwtService,
  ) {}

  async handleConnection(client: Socket, ...args: any[]) {
    const token = client.handshake.headers.authentication as string;
    let payload: JwtPayload;

    try {
      payload = this.jwtService.verify(token);

      // console.log('Cliente conectado:', client.id);
      await this.messageWsService.registerClient(client, payload.id);
    } catch (error) {
      client.disconnect();
      return;
    }
    console.log({ payload });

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

  @SubscribeMessage('message-from-client')
  // handleMessageFromClient() {}
  onMessageFromClient(client: Socket, payload: NewMessageDto) {
    // Emitir info del server al client (solo al cliente)
    // client.emit('message-from-server', {
    //   fullName: 'Soy yo!',
    //   message: payload.message || 'no-message!!!',
    // });

    // Emitir info del server al client (a todos menos al cliente)
    // client.broadcast.emit('message-from-server', {
    //   fullName: 'Soy you!',
    //   message: payload.message || 'no-message!!!',
    // });

    // Emitir info del server al client (a TODOS!!!)
    this.wss.emit('message-from-server', {
      fullName: this.messageWsService.getUserFullName(client.id),
      message: payload.message || 'no-message!!!',
    });
  }
}
