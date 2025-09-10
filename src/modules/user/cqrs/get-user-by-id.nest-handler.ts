import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';
import { GetUserByIdQuery } from '../../../core/application/user/queries/get-user-by-id.query';
import { GetUserByIdHandler as AppHandler } from '../../../core/application/user/handlers/get-user-by-id.handler';
import { USER_REPOSITORY } from '../../../core/application/user/ports/user-repository.port';
import type { IUserRepository } from '../../../core/application/user/ports/user-repository.port';

import type { UserOutput } from '../../../core/application/user/models/user.output';
import { mapAppErrorToHttp } from '../../shared/error-mapper/error-mapper';

@QueryHandler(GetUserByIdQuery)
export class GetUserByIdNestHandler
  implements IQueryHandler<GetUserByIdQuery, UserOutput>
{
  private readonly appHandler: AppHandler;

  constructor(@Inject(USER_REPOSITORY) users: IUserRepository) {
    this.appHandler = new AppHandler(users);
  }

  async execute(query: GetUserByIdQuery): Promise<UserOutput> {
    try {
      return await this.appHandler.execute(query);
    } catch (e: any) {
      throw mapAppErrorToHttp(e);
    }
  }
}
