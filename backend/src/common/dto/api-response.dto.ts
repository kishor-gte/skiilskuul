import { ApiProperty } from '@nestjs/swagger';

export class ApiErrorDetailDto {
  @ApiProperty({ example: 'VALIDATION_ERROR' })
  code!: string;

  @ApiProperty({ example: 'Validation failed' })
  message!: string;

  @ApiProperty({ type: [String], nullable: true, example: ['page must not be less than 1'] })
  details!: string[] | null;

  @ApiProperty({ nullable: true, example: '8db4ef88-7b69-42f5-8b8d-fbd1c86da29a' })
  requestId!: string | null;

  @ApiProperty({ example: '2026-12-21T05:30:00.000Z' })
  timestamp!: string;
}

export class ApiErrorEnvelopeDto {
  @ApiProperty({ example: false })
  success!: false;

  @ApiProperty({ type: ApiErrorDetailDto })
  error!: ApiErrorDetailDto;
}
