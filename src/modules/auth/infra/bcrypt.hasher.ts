import { Injectable } from '@nestjs/common';
import { IPasswordHasher } from 'src/core/application/auth/ports/password-hasher.port';
import * as bcrypt from 'bcrypt';

@Injectable()
export class BcryptHasher implements IPasswordHasher {
  hash(p: string) { return bcrypt.hash(p, 10); }
  compare(p: string, h: string) { return bcrypt.compare(p, h); }
}
