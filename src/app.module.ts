import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { AuthModule } from './modules/auth/auth.module';
import { FormModule } from './modules/form/form.module';
import { UserModule } from './modules/user/user.module';
import { PrismaModule } from './modules/shared/prisma/prisma.module';
@Module({
  imports: [CqrsModule, AuthModule, FormModule, UserModule, PrismaModule],
})
export class AppModule { }
