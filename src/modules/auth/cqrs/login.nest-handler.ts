import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';

import { LoginUserCommand } from 'src/core/application/auth/command/login-user.command';

import { USER_REPOSITORY, REFRESH_TOKEN_REPOSITORY, PASSWORD_HASHER, TOKEN_SERVICE } from 'src/core/application/auth/ports/tokens';
import type { IUserRepository } from 'src/core/application/user/ports/user-repository.port';
import type { IPasswordHasher } from 'src/core/application/auth/ports/password-hasher.port';
import type { ITokenService } from 'src/core/application/auth/ports/token-service.port';
import type { IRefreshTokenRepository } from 'src/core/application/auth/ports/refresh-token-repository.port';

import { randomUUID } from 'crypto';

@CommandHandler(LoginUserCommand)
export class LoginUserNestHandler implements ICommandHandler<LoginUserCommand, { accessToken: string; refreshToken: string; }> {
  constructor(
    @Inject(USER_REPOSITORY) private readonly users: IUserRepository,
    @Inject(PASSWORD_HASHER) private readonly hasher: IPasswordHasher,
    @Inject(TOKEN_SERVICE) private readonly tokens: ITokenService,
    @Inject(REFRESH_TOKEN_REPOSITORY) private readonly refreshRepo: IRefreshTokenRepository,
  ) { }

  async execute(cmd: LoginUserCommand) {
    const user = await this.users.findByEmail(cmd.email);
    if (!user || !user.id || !user.email || !user.hashedPassword) {
      throw new Error('INVALID_CREDENTIALS');
    }

    const ok = await this.hasher.compare(cmd.password, user.hashedPassword);
    if (!ok) throw new Error('INVALID_CREDENTIALS');

    const jti = randomUUID();

    const accessToken = await this.tokens.signAccessToken({
      sub: user.id,
      email: user.email,
    });

    const refreshToken = await this.tokens.signRefreshToken(
      { sub: user.id, email: user.email },
      jti,
    );


    const exp = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    await this.refreshRepo.create({
      id: jti,
      userId: user.id,
      token: refreshToken,
      expiresAt: exp,
    });

    return { accessToken, refreshToken };
  }

}
