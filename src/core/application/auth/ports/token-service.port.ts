export interface ITokenService {
    signAccessToken(p: { sub: string; email: string }): Promise<string>;
    signRefreshToken(p: { sub: string; email: string }, jti: string): Promise<string>;
    verifyAccessToken(t: string): Promise<{ sub: string; email: string }>;
    verifyRefreshToken(t: string): Promise<{ sub: string; email: string; jti: string }>;
}
