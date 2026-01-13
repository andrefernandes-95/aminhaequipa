import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { subdomainMiddleware } from 'src/common/middleware/subdomain.middleware';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import cookieParser from 'cookie-parser';
import * as express from 'express';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(subdomainMiddleware);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  // Swagger setup
  const config = new DocumentBuilder()
    .setTitle('A Minha Equipa API')
    .setDescription('API Documentation')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document); // Accessible at /api

  app.enableCors({
    origin: (origin, callback) => {
      // allow requests with no origin (mobile apps, curl, etc.)
      if (!origin) return callback(null, true);

      const allowed =
        origin === 'http://localhost:5173' ||
        origin.endsWith('.localhost:5173');

      if (allowed) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
  });

  // Enable cookie parsing
  app.use(cookieParser());

  app.use('/uploads', express.static(join(__dirname, '..', '../../uploads')));

  await app.listen(process.env.PORT ?? 3000);
}

bootstrap();
