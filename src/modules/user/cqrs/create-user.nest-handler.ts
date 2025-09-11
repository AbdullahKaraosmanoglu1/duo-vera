import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';
import { USER_REPOSITORY, PASSWORD_HASHER } from 'src/core/application/auth/ports/tokens';
import type { IUserRepository } from 'src/core/application/user/ports/user-repository.port';
import type { IPasswordHasher } from 'src/core/application/auth/ports/password-hasher.port';
import { CreateUserCommand } from 'src/core/application/user/commands/create-user.command';

@CommandHandler(CreateUserCommand)
export class CreateUserNestHandler implements ICommandHandler<CreateUserCommand, string> {
  constructor(
    @Inject(USER_REPOSITORY) private readonly users: IUserRepository,
    @Inject(PASSWORD_HASHER) private readonly hasher: IPasswordHasher,
  ) { }

  async execute(cmd: CreateUserCommand) {
    const exists = await this.users.findByEmail(cmd.email);
    if (exists) throw new Error('ERR_EMAIL_EXISTS');
    const hashed = await this.hasher.hash(cmd.password);
    const user = await this.users.create({ email: cmd.email, hashedPassword: hashed, name: cmd.name });

    return user.id;
  }
}
