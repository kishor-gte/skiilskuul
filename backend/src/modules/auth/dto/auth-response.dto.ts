import { ApiProperty } from '@nestjs/swagger';
import { AccountStatus } from '@prisma/client';

export class AuthUserDto {
  @ApiProperty({ example: '8db4ef88-7b69-42f5-8b8d-fbd1c86da29a' })
  id!: string;

  @ApiProperty({ example: 'user@example.com' })
  email!: string;

  @ApiProperty({ enum: AccountStatus, example: AccountStatus.ACTIVE })
  status!: AccountStatus;
}

export class LoginResponseDto {
  @ApiProperty({ description: 'Short-lived JWT access token (send via Authorization: Bearer).' })
  accessToken!: string;

  @ApiProperty({ type: AuthUserDto })
  user!: AuthUserDto;
}

export class RefreshResponseDto {
  @ApiProperty({ description: 'Newly issued short-lived JWT access token.' })
  accessToken!: string;
}

export class LogoutResponseDto {
  @ApiProperty({ example: true })
  loggedOut!: boolean;
}
