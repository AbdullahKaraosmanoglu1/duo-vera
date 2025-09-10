import { Module } from '@nestjs/common';
import { SharedCqrsModule } from '../shared/cqrs/cqrs.module';
import { AuthModule } from '../auth/auth.module'; // <-- hasher için
import { UserController } from './http/user.controller';
import { PrismaUserRepository } from './infra/prisma-user.repository';
import { USER_REPOSITORY } from '../../core/application/user/ports/user-repository.port';

import { CreateUserNestHandler } from './cqrs/create-user.nest-handler'; // <-- yeni sınıf
import { GetUserByIdNestHandler } from './cqrs/get-user-by-id.nest-handler';

const NEST_HANDLERS = [CreateUserNestHandler, GetUserByIdNestHandler];

@Module({
  imports: [SharedCqrsModule, AuthModule], // <-- PASSWORD_HASHER buradan gelir
  controllers: [UserController],
  providers: [
    ...NEST_HANDLERS,
    { provide: USER_REPOSITORY, useClass: PrismaUserRepository },
  ],
})
export class UserModule { }
