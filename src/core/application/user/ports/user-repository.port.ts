import type { User } from '../../../domain/user/user.entity';

// DI token
export const USER_REPOSITORY = Symbol('USER_REPOSITORY');

export interface CreateUserInput {
  email: string;
  hashedPassword: string;
  name: string;
}

export interface IUserRepository {
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  create(data: { email: string; hashedPassword: string; name?: string | null }): Promise<User>;
}
