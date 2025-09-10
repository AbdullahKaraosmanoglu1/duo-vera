import { Module } from '@nestjs/common';
import { SharedCqrsModule } from '../shared/cqrs/cqrs.module';
import { PASSWORD_HASHER } from '../../core/application/auth/ports/tokens';
import { BcryptHasher } from './infra/bcrypt.hasher';
import { AuthController } from './http/auth.controller';
import { LoginNestHandler } from './cqrs/login.nest-handler';
import { RegisterNestHandler } from './cqrs/register.nest-handler';

const NEST_HANDLERS = [LoginNestHandler, RegisterNestHandler];

@Module({
  imports: [SharedCqrsModule],
  controllers: [AuthController],
  providers: [
    ...NEST_HANDLERS,
    { provide: PASSWORD_HASHER, useClass: BcryptHasher },
  ],
  // export'u mapping objesiyle değil token ile yapın:
  exports: [PASSWORD_HASHER],
})
export class AuthModule { }
