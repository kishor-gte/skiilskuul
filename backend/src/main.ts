import { Logger, LogLevel as NestLogLevel, ValidationPipe, VersioningType } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import cookieParser from 'cookie-parser';
import { json, urlencoded } from 'express';
import helmet from 'helmet';
import { AppModule } from './app.module';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';
import { ResponseTransformInterceptor } from './common/interceptors/response-transform.interceptor';
import { isSwaggerEnabled, LogLevel, NodeEnvironment } from './config/env.validation';

function resolveLogLevels(level: LogLevel): NestLogLevel[] {
  const hierarchy: NestLogLevel[] = ['error', 'warn', 'log', 'debug', 'verbose'];
  const index = hierarchy.indexOf(level);
  return index === -1 ? ['error', 'warn', 'log'] : hierarchy.slice(0, index + 1);
}

async function bootstrap(): Promise<void> {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  const configService = app.get(ConfigService);

  const nodeEnv = configService.get<NodeEnvironment>('NODE_ENV', NodeEnvironment.Development);
  const logLevel = configService.get<LogLevel>('LOG_LEVEL', LogLevel.Log);
  app.useLogger(resolveLogLevels(logLevel));

  const port = configService.get<number>('PORT', 4001);
  const apiPrefix = configService.get<string>('API_PREFIX', 'api');
  const bodyLimit = configService.get<string>('BODY_LIMIT', '1mb');
  const corsOrigins = configService
    .get<string>('CORS_ORIGINS', 'http://localhost:3000')
    .split(',')
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0);
  const swaggerEnabled = isSwaggerEnabled(
    nodeEnv,
    configService.get<boolean | undefined>('SWAGGER_ENABLED'),
  );

  // Security headers, cookies, and request body limits
  app.use(helmet());
  app.use(cookieParser());
  app.use(json({ limit: bodyLimit }));
  app.use(urlencoded({ extended: true, limit: bodyLimit }));

  app.enableCors({
    origin: corsOrigins,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Request-Id'],
  });

  app.setGlobalPrefix(apiPrefix);
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      stopAtFirstError: false,
    }),
  );

  app.useGlobalFilters(new AllExceptionsFilter());
  app.useGlobalInterceptors(new ResponseTransformInterceptor());
  app.enableShutdownHooks();

  if (swaggerEnabled) {
    const swaggerConfig = new DocumentBuilder()
      .setTitle('SkillSkuul Backend API')
      .setDescription('Production-ready modular monolith REST API for SkillSkuul.')
      .setVersion('1.0.0')
      .addBearerAuth()
      .addTag('Health', 'Service and database health probes')
      .addTag('Auth', 'Generic authentication and refresh-session management')
      .build();

    const document = SwaggerModule.createDocument(app, swaggerConfig);
    SwaggerModule.setup(`${apiPrefix}/docs`, app, document);
    logger.log(`Swagger UI enabled at http://localhost:${port}/${apiPrefix}/docs`);
  }

  await app.listen(port);
  logger.log(`SkillSkuul API is running on http://localhost:${port}/${apiPrefix}/v1`);
}

void bootstrap();
