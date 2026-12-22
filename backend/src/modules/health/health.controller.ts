import { Controller, Get, ServiceUnavailableException } from '@nestjs/common';
import {
  ApiOkResponse,
  ApiOperation,
  ApiServiceUnavailableResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Public } from '../auth/decorators/public.decorator';
import { HealthResponseEnvelopeDto } from './dto/health-response.dto';
import { HealthService, HealthStatus, LivenessStatus } from './health.service';

@ApiTags('Health')
@Public()
@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  @ApiOperation({
    summary: 'Check application and database health',
    description:
      'Returns service status, uptime, and live PostgreSQL connectivity status without exposing credentials or internal host details.',
  })
  @ApiOkResponse({
    description: 'Health check result',
    type: HealthResponseEnvelopeDto,
  })
  async check(): Promise<HealthStatus> {
    return this.healthService.getHealth();
  }

  @Get('live')
  @ApiOperation({
    summary: 'Liveness probe',
    description: 'Verifies the Node.js HTTP process is alive without querying PostgreSQL.',
  })
  @ApiOkResponse({ description: 'Process is alive' })
  live(): LivenessStatus {
    return this.healthService.getLiveness();
  }

  @Get('ready')
  @ApiOperation({
    summary: 'Readiness probe',
    description:
      'Verifies PostgreSQL readiness via SELECT 1. Returns 503 if DATABASE_URL is configured but unreachable.',
  })
  @ApiOkResponse({ description: 'Service is ready to accept traffic' })
  @ApiServiceUnavailableResponse({ description: 'Database is disconnected' })
  async ready(): Promise<HealthStatus> {
    const status = await this.healthService.getHealth();
    if (status.database === 'disconnected') {
      throw new ServiceUnavailableException('Database unavailable');
    }
    return status;
  }
}
