import { Injectable } from '@nestjs/common';
import { PrismaPlatformService } from 'src/modules/shared/prisma/prisma-platform.service';
import { IUserRepository } from 'src/core/application/user/ports/user-repository.port';

@Injectable()
export class PrismaUserRepository implements IUserRepository {
  constructor(private readonly db: PrismaPlatformService) { }

  findById(id: string) {
    return this.db.user.findUnique({
      where: { id },
      select: { id: true, email: true, name: true, createdAt: true, updatedAt: true },
    }) as any;
  }

  // ⬇️ LOGIN için hashedPassword mutlaka gelsin
  findByEmail(email: string) {
    return this.db.user.findUnique({
      where: { email },
      select: {
        id: true,
        email: true,
        name: true,
        hashedPassword: true,   // <— kritik
        createdAt: true,
        updatedAt: true,
      },
    }) as any;
  }

  create(data: { email: string; hashedPassword: string; name?: string | null }) {
    return this.db.user.create({ data }) as any;
  }
}
