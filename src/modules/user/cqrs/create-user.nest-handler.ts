import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';
import { CreateUserCommand } from '../../../core/application/user/commands/create-user.command';
import { CreateUserHandler as AppHandler } from '../../../core/application/user/handlers/create-user.handler';
import { USER_REPOSITORY } from '../../../core/application/user/ports/user-repository.port';
import type { IUserRepository } from '../../../core/application/user/ports/user-repository.port';
import { PASSWORD_HASHER } from '../../../core/application/auth/ports/tokens';
import type { IPasswordHasher } from '../../../core/application/auth/ports/password-hasher.port';
import { mapAppErrorToHttp } from '../../shared/error-mapper/error-mapper';

@CommandHandler(CreateUserCommand)
export class CreateUserNestHandler
  implements ICommandHandler<CreateUserCommand, string> {
  private readonly appHandler: AppHandler;

  constructor(
    @Inject(USER_REPOSITORY) users: IUserRepository,
    @Inject(PASSWORD_HASHER) hasher: IPasswordHasher,
  ) {
    this.appHandler = new AppHandler(users, hasher);
  }

  async execute(command: CreateUserCommand): Promise<string> {
    try {
      return await this.appHandler.execute(command);
    } catch (e: any) {
      throw mapAppErrorToHttp(e);
    }
  }
}
