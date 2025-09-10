import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient as AppdataClient } from '../../../../prisma/generated/appdata';

@Injectable()
export class PrismaAppdataService
  extends AppdataClient
  implements OnModuleInit, OnModuleDestroy {
  async onModuleInit() { await this.$connect(); }
  async onModuleDestroy() { await this.$disconnect(); }
}
