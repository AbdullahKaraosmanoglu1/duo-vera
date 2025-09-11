import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';

import { RefreshTokenCommand } from '../command/refresh-token.command';
import { REFRESH_TOKEN_REPOSITORY, TOKEN_SERVICE } from '../ports/tokens';
import type { ITokenService } from '../ports/token-service.port';
import type { IRefreshTokenRepository } from 'src/core/application/auth/ports/refresh-token-repository.port';
import { randomUUID } from 'crypto';

@CommandHandler(RefreshTokenCommand)
export class RefreshTokenNestHandler implements ICommandHandler<RefreshTokenCommand, { accessToken: string; refreshToken: string; }> {
    constructor(
        @Inject(TOKEN_SERVICE) private readonly tokens: ITokenService,
        @Inject(REFRESH_TOKEN_REPOSITORY) private readonly refreshRepo: IRefreshTokenRepository,
    ) { }

    async execute(cmd: RefreshTokenCommand) {
        const payload = await this.tokens.verifyRefreshToken(cmd.refreshToken); // { sub, email, jti }

        const record = await this.refreshRepo.findById(payload.jti);
        if (!record || record.isRevoked || record.token !== cmd.refreshToken || record.expiresAt < new Date()) {
            throw new Error('TOKEN_INVALID');
        }

        await this.refreshRepo.revokeById(payload.jti);

        const newJti = randomUUID();
        const accessToken = await this.tokens.signAccessToken({ sub: payload.sub, email: payload.email });
        const refreshToken = await this.tokens.signRefreshToken({ sub: payload.sub, email: payload.email, jti: newJti });

        const exp = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
        await this.refreshRepo.create({ id: newJti, userId: payload.sub, token: refreshToken, expiresAt: exp });

        return { accessToken, refreshToken };
    }
}
