import { Injectable } from '@nestjs/common';
import { DatabaseConnectionStatus, PrismaService } from '../database/prisma.service';

export interface LivenessStatus {
  status: 'ok';
  service: string;
  uptimeSeconds: number;
}

export interface HealthStatus {
  status: 'ok' | 'degraded';
  service: string;
  uptimeSeconds: number;
  database: DatabaseConnectionStatus;
}

@Injectable()
export class HealthService {
  constructor(private readonly prismaService: PrismaService) {}

  getLiveness(): LivenessStatus {
    return {
      status: 'ok',
      service: 'skillskuul-backend',
      uptimeSeconds: Math.floor(process.uptime()),
    };
  }

  async getHealth(): Promise<HealthStatus> {
    const database = await this.prismaService.checkConnection();

    return {
      status: database === 'disconnected' ? 'degraded' : 'ok',
      service: 'skillskuul-backend',
      uptimeSeconds: Math.floor(process.uptime()),
      database,
    };
  }
}
