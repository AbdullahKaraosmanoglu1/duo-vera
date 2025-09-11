import 'reflect-metadata';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ClsServiceManager } from 'nestjs-cls';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Global validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // DTO’da olmayan alanları kırp
      forbidNonWhitelisted: true, // DTO dışı alan gelirse 400
      transform: true, // primitive ↔ DTO dönüşümleri
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  // (Opsiyonel) CLS ile correlationId/trace
  const cls = ClsServiceManager.getClsService();
  app.use((req, _res, next) => {
    cls.run(() => {
      cls.set(
        'correlationId',
        req.headers['x-correlation-id'] ?? 'no-correlation-id',
      );
      next();
    });
  });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
