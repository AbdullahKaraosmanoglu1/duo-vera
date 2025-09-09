import { PrismaClient as AppdataClient } from '../../../../prisma/generated/appdata';
export class PrismaAppdataService extends AppdataClient {
    constructor() { super(); }
}