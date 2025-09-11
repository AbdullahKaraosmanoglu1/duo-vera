// src/modules/shared/security/security.module.ts
import { Module } from '@nestjs/common';
import { PASSWORD_HASHER } from 'src/core/application/auth/ports/tokens';
import { BcryptHasher } from 'src/modules/auth/infra/bcrypt.hasher';

@Module({
    providers: [{ provide: PASSWORD_HASHER, useClass: BcryptHasher }],
    exports: [{ provide: PASSWORD_HASHER, useClass: BcryptHasher }],
})
export class SecurityModule { }
