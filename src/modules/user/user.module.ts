import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { PrismaModule } from 'src/modules/shared/prisma/prisma.module';

import { USER_REPOSITORY, PASSWORD_HASHER } from 'src/core/application/auth/ports/tokens';
import { PrismaUserRepository } from './infra/prisma-user.repository';

// Hasher (senin class ismi neyse onu kullan)
import { BcryptHasher } from 'src/modules/auth/infra/bcrypt.hasher';

// Handler
import { CreateUserNestHandler } from './cqrs/create-user.nest-handler';

@Module({
  imports: [CqrsModule, PrismaModule],
  providers: [
    CreateUserNestHandler,
    { provide: USER_REPOSITORY, useClass: PrismaUserRepository }, // <-- GEREKLİ
    { provide: PASSWORD_HASHER, useClass: BcryptHasher },         // <-- Ekledin
  ],
  // (opsiyonel) başka modüller kullanacaksa export et:
  // exports: [USER_REPOSITORY, PASSWORD_HASHER],
})
export class UserModule { }
