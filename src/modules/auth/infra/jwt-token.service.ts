// jwt.token.service.ts
import { ITokenService } from "src/core/application/auth/ports/token-service.port";
import { JwtService } from '@nestjs/jwt';

export class JwtTokenService implements ITokenService {
  constructor(
    private readonly jwt: JwtService,
    private readonly secret: string,
    private readonly accessTtl = '15m',
    private readonly refreshTtl = '30d',
  ) { }

  signAccessToken(p: { sub: string; email: string }) {
    return this.jwt.signAsync(p, { secret: this.secret, expiresIn: this.accessTtl });
  }

  // SADECE payload'ta jti var, options.jwtid YOK!
  signRefreshToken(p: { sub: string; email: string; jti: string }) {
    return this.jwt.signAsync(p, { secret: this.secret, expiresIn: this.refreshTtl });
  }

  verifyAccessToken(t: string) {
    return this.jwt.verifyAsync<{ sub: string; email: string }>(t, { secret: this.secret });
  }
  verifyRefreshToken(t: string) {
    return this.jwt.verifyAsync<{ sub: string; email: string; jti: string }>(t, { secret: this.secret });
  }
}
