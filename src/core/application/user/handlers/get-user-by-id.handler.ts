import type { IUserRepository } from '../ports/user-repository.port';
import { AppErrorCodes } from '../../../_shared/errors/app-error-codes';
import { GetUserByIdQuery } from '../queries/get-user-by-id.query';
import { UserMapper } from '../mapping/user.mapper';
import type { UserOutput } from '../models/user.output';

export class GetUserByIdHandler {
  constructor(private readonly users: IUserRepository) {}

  async execute(q: GetUserByIdQuery): Promise<UserOutput> {
    const user = await this.users.findById(q.id);
    if (!user)
      throw { code: AppErrorCodes.USER_NOT_FOUND, message: 'User not found' };
    return UserMapper.toOutput(user);
  }
}
