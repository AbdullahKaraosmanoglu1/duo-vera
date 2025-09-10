import type { IUserRepository } from '../../../core/application/user/ports/user-repository.port';
import type { IPasswordHasher } from '../../../core/application/auth/ports/password-hasher.port';
import { AppErrorCodes } from '../../../core/_shared/errors/app-error-codes';
import { CreateUserCommand } from '../../../core/application/user/commands/create-user.command';

export class CreateUserHandler {
  constructor(
    private readonly users: IUserRepository,
    private readonly hasher: IPasswordHasher,
  ) {}

  /**
   * Yeni kullanıcı oluşturur, e-posta tekilliğini korur ve hash’ler.
   * @returns created user id
   */
  async execute(command: CreateUserCommand): Promise<string> {
    const { email, password, name } = command;

    // e-posta tekilliği
    const existing = await this.users.findByEmail(email);
    if (existing) {
      // AppError (basit obje) — error-mapper bunu HTTP 409'a çevirir
      throw {
        code: AppErrorCodes.ERR_EMAIL_EXISTS,
        message: 'Email already exists',
      };
    }

    const passwordHash = await this.hasher.hash(password);

    const created = await this.users.create({
      email,
      passwordHash,
      name,
    });

    // create ya id döndürür veya { id } döndürüyor olabilir — ikisini de destekle
    // (repo implementasyonuna göre uyumlu)
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    const id = typeof created === 'string' ? created : (created as any)?.id;
    if (!id) {
      throw {
        code: AppErrorCodes.UNEXPECTED_ERROR,
        message: 'User creation failed',
      };
    }
    return id as string;
  }
}
