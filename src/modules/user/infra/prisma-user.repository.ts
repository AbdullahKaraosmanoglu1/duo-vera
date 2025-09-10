// src/modules/user/infra/prisma-user.repository.ts
import { Injectable } from '@nestjs/common';
import { PrismaPlatformService } from '../../shared/prisma/prisma-platform.service';
import type {
  IUserRepository,
  CreateUserInput,
} from '../../../core/application/user/ports/user-repository.port';
import { User } from '../../../core/domain/user/user.entity';

@Injectable()
export class PrismaUserRepository implements IUserRepository {
  constructor(private readonly prisma: PrismaPlatformService) {}

  private toDomain(u: any): User {
    return new User(
      u.id,
      u.email,
      u.passwordHash,
      u.name,
      u.createdAt,
      u.updatedAt,
    );
  }

  async findById(id: string): Promise<User | null> {
    const u = await this.prisma.user.findUnique({ where: { id } });
    return u ? this.toDomain(u) : null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const u = await this.prisma.user.findUnique({ where: { email } });
    return u ? this.toDomain(u) : null;
  }

  async create(input: CreateUserInput): Promise<string> {
    const u = await this.prisma.user.create({
      data: {
        email: input.email,
        passwordHash: input.passwordHash,
        name: input.name,
      },
      select: { id: true },
    });
    return u.id;
  }
}
// passwordHash burada saklanır, User entity'sinde değil
// çünkü domain katmanında hash'leme yok
// sadece repository implementasyonunda var
