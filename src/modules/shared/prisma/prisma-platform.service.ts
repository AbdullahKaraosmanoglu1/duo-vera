import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient as PlatformPrismaClient } from '../../../../prisma/generated/platform';

@Injectable()
export class PrismaPlatformService
  extends PlatformPrismaClient
  implements OnModuleInit, OnModuleDestroy {
  async onModuleInit() { await this.$connect(); }
  async onModuleDestroy() { await this.$disconnect(); }
  // public readonly client = this; // (opsiyonel)
}
