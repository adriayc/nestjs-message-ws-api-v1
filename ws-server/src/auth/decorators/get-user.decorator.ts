import {
  createParamDecorator,
  ExecutionContext,
  InternalServerErrorException,
} from '@nestjs/common';

import { User } from '../entities/user.entity';

export const GetUser = () =>
  createParamDecorator(
    (data: undefined | string, context: ExecutionContext) => {
      const req = context.switchToHttp().getRequest();
      const user = req.user as User;

      if (!user)
        throw new InternalServerErrorException('User not found in request');

      // eslint-disable-next-line @typescript-eslint/no-unsafe-return
      return !data ? user : user[data];
    },
  );
