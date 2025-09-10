import { Module } from '@nestjs/common';
import { SharedCqrsModule } from '../shared/cqrs/cqrs.module'; // ../shared/...
import { UserController } from './http/user.controller'; // ./http/...
import { PrismaUserRepository } from './infra/prisma-user.repository'; // ./infra/...
import { USER_REPOSITORY } from '../../core/application/user/ports/user-repository.port'; // ../../core/...

import { CreateUserHandler } from './cqrs/create-user.nest-handler'; // ./cqrs/...
import { GetUserByIdNestHandler } from './cqrs/get-user-by-id.nest-handler';

const NEST_HANDLERS = [CreateUserHandler, GetUserByIdNestHandler];

@Module({
  imports: [SharedCqrsModule],
  controllers: [UserController],
  providers: [
    ...NEST_HANDLERS,
    { provide: USER_REPOSITORY, useClass: PrismaUserRepository },
  ],
})
export class UserModule {}
