export interface IRefreshTokenRepository {
    create(data: { id: string; userId: string; token: string; expiresAt: Date }): Promise<void>;
    findById(id: string): Promise<{ id: string; userId: string; token: string; isRevoked: boolean; expiresAt: Date } | null>;
    revokeById(id: string): Promise<void>;
    revokeAllUserTokens(userId: string): Promise<void>;
}