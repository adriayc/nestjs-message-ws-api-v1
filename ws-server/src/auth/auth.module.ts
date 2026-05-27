import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';

import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { User } from './entities/user.entity';
import { JwtStrategy } from './strategies/jwt.strategy';

@Module({
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
  imports: [
    // ConfigModule to access environment variables
    ConfigModule,
    // Register the User entity with TypeORM
    TypeOrmModule.forFeature([User]),
    // PassportModule to handle authentication strategies
    PassportModule.register({ defaultStrategy: 'jwt' }),
    // JwtModule to handle JWT token generation and validation
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configServive: ConfigService) => ({
        secret: configServive.get('JWT_SECRET'),
        signOptions: { expiresIn: '2h' },
      }),
    }),
  ],
  exports: [TypeOrmModule, JwtModule],
})
export class AuthModule {}
