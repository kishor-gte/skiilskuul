import { AccountStatus } from '@prisma/client';
import { Request } from 'express';

export interface AccessTokenPayload {
  sub: string;
  email: string;
  status: AccountStatus;
  iss?: string;
  aud?: string;
  iat?: number;
  exp?: number;
}

export interface AuthenticatedUser {
  id: string;
  email: string;
  status: AccountStatus;
}

export interface RequestWithUser extends Request {
  user?: AuthenticatedUser;
}
