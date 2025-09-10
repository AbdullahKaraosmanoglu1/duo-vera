import { Injectable } from '@nestjs/common';

@Injectable()
export class JwtTokenService {
  // NOT: Gerçek JWT için @nestjs/jwt entegre et
  sign(payload: Record<string, any>): string {
    return Buffer.from(JSON.stringify({ payload, iat: Date.now() })).toString(
      'base64url',
    );
  }
}
