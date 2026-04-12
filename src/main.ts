import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import compression from 'compression';
import { json, urlencoded } from 'express';
import helmet from 'helmet';

import { GlobalExceptionFilter } from './common/filters/global-exception.filter';
import { SendResponseInterceptor } from './common/interceptors/send-response.interceptor';
import { AppModule } from './core/app.module';
import { AppLogger } from './logger/logger.service';

async function bootstrap() {
  const logger = new AppLogger();

  const app = await NestFactory.create(AppModule, { logger });

  const configService = app.get(ConfigService);

  app.enableShutdownHooks();
  app.setGlobalPrefix('api/v1');
  app.getHttpAdapter().getInstance().set('trust proxy', 1);

  app.use(helmet());
  app.use(compression());

  // app.use('/stripe/webhook', raw({ type: 'application/json' }));

  app.enableCors({
    origin: configService.get<string[]>('app.corsOrigins') || '*',
    credentials: true,
  });

  app.use(json());
  app.use(urlencoded({ extended: true }));

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      stopAtFirstError: true,
    }),
  );

  app.useGlobalInterceptors(new SendResponseInterceptor());
  app.useGlobalFilters(new GlobalExceptionFilter());

  const port = configService.get<number>('app.port') || 3000;

  await app.listen(port);
  logger.log(`App running on http://localhost:${port}`);
}

bootstrap();
