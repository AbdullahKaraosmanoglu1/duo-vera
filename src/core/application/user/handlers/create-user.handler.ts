import type { IUserRepository } from '../ports/user-repository.port';
import type { IPasswordHasher } from '../../auth/ports/password-hasher.port';
import { AppErrorCodes } from '../../../_shared/errors/app-error-codes';
import { CreateUserCommand } from '../commands/create-user.command';

export class CreateUserHandler {
  constructor(
    private readonly users: IUserRepository,
    private readonly hasher: IPasswordHasher,
  ) { }

  async execute(cmd: CreateUserCommand): Promise<string> {
    const exists = await this.users.findByEmail(cmd.email);
    if (exists)
      throw {
        code: AppErrorCodes.ERR_EMAIL_EXISTS,
        message: 'Email already exists',
      };

    const hash = await this.hasher.hash(cmd.password);
    const created = await this.users.create({
      email: cmd.email,
      hashedPassword: hash,
      name: cmd.name,
    });
    return typeof created === 'string' ? created : (created as any).id;
  }
}
