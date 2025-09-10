import { Global, Module } from '@nestjs/common';
import { PrismaPlatformService } from './prisma-platform.service';
import { PrismaAppdataService } from './prisma-appdata.service';

@Global()
@Module({
    providers: [PrismaPlatformService, PrismaAppdataService],
    exports: [PrismaPlatformService, PrismaAppdataService],
})
export class PrismaModule { }
