import { ApiProperty } from '@nestjs/swagger';

export class HealthDataDto {
  @ApiProperty({ enum: ['ok', 'degraded'], example: 'ok' })
  status!: 'ok' | 'degraded';

  @ApiProperty({ example: 'skillskuul-backend' })
  service!: string;

  @ApiProperty({ example: 42 })
  uptimeSeconds!: number;

  @ApiProperty({ enum: ['connected', 'disconnected', 'not_configured'], example: 'connected' })
  database!: 'connected' | 'disconnected' | 'not_configured';
}

export class HealthResponseEnvelopeDto {
  @ApiProperty({ example: true })
  success!: true;

  @ApiProperty({ type: HealthDataDto })
  data!: HealthDataDto;

  @ApiProperty({ example: '2026-12-21T05:30:00.000Z' })
  timestamp!: string;
}
