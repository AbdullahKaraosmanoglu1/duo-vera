import type { User } from '../../../domain/user/user.entity';
import type { UserOutput } from '../models/user.output';

export class UserMapper {
  static toOutput(entity: User): UserOutput {
    return {
      id: entity.id,
      email: entity.email,
      name: entity.name,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    };
  }
}
