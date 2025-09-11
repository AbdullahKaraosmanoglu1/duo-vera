// src/modules/auth/infra/prisma-refresh-token.repository.ts
import { Injectable } from '@nestjs/common';
import { PrismaPlatformService } from 'src/modules/shared/prisma/prisma-platform.service';
import { IRefreshTokenRepository } from 'src/core/application/auth/ports/refresh-token-repository.port';

@Injectable()
export class PrismaRefreshTokenRepository implements IRefreshTokenRepository {
    constructor(private readonly db: PrismaPlatformService) { }

    async create(data: { id: string; userId: string; token: string; expiresAt: Date }): Promise<void> {
        await this.db.refreshToken.create({ data });
    }
    findById(id: string) {
        return this.db.refreshToken.findUnique({ where: { id } }) as any;
    }
    async revokeById(id: string): Promise<void> {
        await this.db.refreshToken.update({ where: { id }, data: { isRevoked: true } });
    }
    async revokeAllUserTokens(userId: string): Promise<void> {
        await this.db.refreshToken.updateMany({ where: { userId, isRevoked: false }, data: { isRevoked: true } });
    }
}
