import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { AppModule } from './app.module';
import { AllExceptionsFilter } from './common/filters/http-exception.filter';
import * as dotenv from 'dotenv';

dotenv.config();

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);

  const port = process.env.PORT || 4000;
  const apiPrefix = process.env.API_PREFIX || 'api';

  // Global API Prefix
  app.setGlobalPrefix(apiPrefix);

  // Security: Enable CORS with restricted origins (OWASP ASVS Level 2)
  const allowedOrigins = process.env.ALLOWED_ORIGINS
    ? process.env.ALLOWED_ORIGINS.split(',')
    : ['http://localhost:5173', 'app://quarrybooks'];

  app.enableCors({
    origin: allowedOrigins,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    credentials: true
  });

  // Security: Global DTO Validation Pipe with strict whitelisting to block mass-assignment
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true
    })
  );

  // Security: Global Exception Filter to prevent internal error leakage
  app.useGlobalFilters(new AllExceptionsFilter());

  await app.listen(port);
  logger.log(`QuarryBooks Application A API listening on port ${port} with prefix /${apiPrefix}`);
}

bootstrap();
