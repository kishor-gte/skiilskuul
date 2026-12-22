import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaClient } from '@prisma/client';

export type DatabaseConnectionStatus = 'connected' | 'disconnected' | 'not_configured';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PrismaService.name);
  private readonly databaseUrl: string | undefined;

  constructor(configService: ConfigService) {
    const databaseUrl = configService.get<string>('DATABASE_URL');

    super(
      databaseUrl
        ? {
            datasources: {
              db: {
                url: databaseUrl,
              },
            },
          }
        : undefined,
    );

    this.databaseUrl = databaseUrl;
  }

  async onModuleInit(): Promise<void> {
    if (!this.databaseUrl) {
      this.logger.warn('DATABASE_URL is not configured. Skipping PostgreSQL connection.');
      return;
    }

    try {
      await this.$connect();
      this.logger.log('Connected to PostgreSQL via Prisma.');
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      this.logger.error(`Failed to connect to PostgreSQL on startup: ${message}`);
    }
  }

  async onModuleDestroy(): Promise<void> {
    if (!this.databaseUrl) {
      return;
    }

    try {
      await this.$disconnect();
      this.logger.log('Disconnected from PostgreSQL gracefully.');
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      this.logger.error(`Error disconnecting from PostgreSQL: ${message}`);
    }
  }

  isConfigured(): boolean {
    return Boolean(this.databaseUrl);
  }

  async checkConnection(): Promise<DatabaseConnectionStatus> {
    if (!this.databaseUrl) {
      return 'not_configured';
    }

    try {
      await this.$queryRaw`SELECT 1`;
      return 'connected';
    } catch {
      return 'disconnected';
    }
  }
}
