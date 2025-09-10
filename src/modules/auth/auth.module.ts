import { Module } from '@nestjs/common';
import { SharedCqrsModule } from '../shared/cqrs/cqrs.module';
import { PASSWORD_HASHER } from '../../core/application/auth/ports/tokens';
import { BcryptHasher } from './infra/bcrypt.hasher';
import { AuthController } from './http/auth.controller';

@Module({
  controllers: [AuthController],
  imports: [SharedCqrsModule],
  providers: [
    { provide: PASSWORD_HASHER, useClass: BcryptHasher },
    // ... diğer handler/controller/repo
  ],
  exports: [{ provide: PASSWORD_HASHER, useClass: BcryptHasher }],
})
export class AuthModule { }
