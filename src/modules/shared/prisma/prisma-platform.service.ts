import { PrismaClient as PlatformClient } from '../../../../prisma/generated/platform';
export class PrismaPlatformService extends PlatformClient {
    constructor() { super(); }
}