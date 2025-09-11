// src/modules/auth/auth.module.ts
import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { PrismaModule } from 'src/modules/shared/prisma/prisma.module';
import { AuthController } from './http/auth.controller';

import { USER_REPOSITORY, REFRESH_TOKEN_REPOSITORY, PASSWORD_HASHER, TOKEN_SERVICE } from 'src/core/application/auth/ports/tokens';

import { PrismaUserRepository } from '../user/infra/prisma-user.repository';
import { PrismaRefreshTokenRepository } from './infra/prisma-refresh-token.repository';
import { BcryptHasher } from './infra/bcrypt.hasher';
import { JwtTokenService } from './infra/jwt-token.service';

import { LoginUserNestHandler } from './cqrs/login.nest-handler';
import { RefreshTokenNestHandler } from 'src/core/application/auth/handler/refresh-token.handler';

@Module({
  imports: [CqrsModule, PrismaModule, JwtModule.register({})],
  controllers: [AuthController],
  providers: [
    LoginUserNestHandler,
    RefreshTokenNestHandler,
    { provide: USER_REPOSITORY, useClass: PrismaUserRepository },
    { provide: REFRESH_TOKEN_REPOSITORY, useClass: PrismaRefreshTokenRepository },
    { provide: PASSWORD_HASHER, useClass: BcryptHasher },
    {
      provide: TOKEN_SERVICE,
      useFactory: (jwt: JwtService) =>
        new JwtTokenService(
          jwt,
          process.env.JWT_SECRET!,
          process.env.JWT_EXPIRES_IN ?? '15m',
          process.env.REFRESH_EXPIRES_IN ?? '30d',
        ),
      inject: [JwtService],
    },
  ],
  exports: [TOKEN_SERVICE], // /users/me guard için
})
export class AuthModule { }
