import { randomUUID } from 'crypto';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AccountStatus } from '@prisma/client';
import { PrismaService } from '../database/prisma.service';
import { PasswordService } from './password.service';
import { TokenService } from './token.service';
import { AuthenticatedUser } from './types/auth.types';

export interface SessionMetadata {
  userAgent?: string;
  ipAddress?: string;
}

export interface LoginResult {
  accessToken: string;
  refreshToken: string;
  user: AuthenticatedUser;
}

export interface RefreshResult {
  accessToken: string;
  refreshToken: string;
}

type AtomicRotationOutcome =
  { rotated: true; user: AuthenticatedUser; refreshToken: string } | { rotated: false };

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly passwordService: PasswordService,
    private readonly tokenService: TokenService,
  ) {}

  async login(email: string, password: string, metadata: SessionMetadata): Promise<LoginResult> {
    const normalizedEmail = email.trim().toLowerCase();
    const user = await this.prisma.user.findUnique({
      where: { email: normalizedEmail },
      select: {
        id: true,
        email: true,
        passwordHash: true,
        status: true,
      },
    });

    if (!user) {
      await this.passwordService.verifyDummy(password);
      throw new UnauthorizedException('Invalid credentials');
    }

    const passwordValid = await this.passwordService.verify(user.passwordHash, password);
    if (!passwordValid || user.status !== AccountStatus.ACTIVE) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const authenticatedUser: AuthenticatedUser = {
      id: user.id,
      email: user.email,
      status: user.status,
    };

    const rawRefreshToken = this.tokenService.generateRefreshToken();
    const tokenHash = this.tokenService.hashRefreshToken(rawRefreshToken);
    const expiresAt = this.tokenService.getRefreshTokenExpiry();

    await this.prisma.refreshSession.create({
      data: {
        userId: user.id,
        familyId: randomUUID(),
        tokenHash,
        expiresAt,
        userAgent: metadata.userAgent?.slice(0, 512),
        ipAddress: metadata.ipAddress?.slice(0, 45),
      },
    });

    const accessToken = await this.tokenService.signAccessToken(authenticatedUser);

    return {
      accessToken,
      refreshToken: rawRefreshToken,
      user: authenticatedUser,
    };
  }

  async refresh(rawRefreshToken: string, metadata: SessionMetadata): Promise<RefreshResult> {
    if (!rawRefreshToken || rawRefreshToken.length > 256) {
      throw new UnauthorizedException('Unauthorized');
    }

    const tokenHash = this.tokenService.hashRefreshToken(rawRefreshToken);
    const now = new Date();
    const nextRawRefreshToken = this.tokenService.generateRefreshToken();
    const nextTokenHash = this.tokenService.hashRefreshToken(nextRawRefreshToken);
    const nextExpiresAt = this.tokenService.getRefreshTokenExpiry(now);

    // Return a sentinel rather than throwing inside the transaction so that
    // reuse-detection revocations commit instead of being rolled back.
    const outcome: AtomicRotationOutcome = await this.prisma.$transaction(async (tx) => {
      const session = await tx.refreshSession.findUnique({
        where: { tokenHash },
        include: {
          user: {
            select: {
              id: true,
              email: true,
              status: true,
            },
          },
        },
      });

      if (!session) {
        return { rotated: false };
      }

      if (session.revokedAt !== null) {
        // Reuse detected: revoke all active sessions in the token family.
        await tx.refreshSession.updateMany({
          where: { familyId: session.familyId, revokedAt: null },
          data: { revokedAt: now },
        });
        return { rotated: false };
      }

      if (session.expiresAt <= now || session.user.status !== AccountStatus.ACTIVE) {
        await tx.refreshSession.updateMany({
          where: { id: session.id, revokedAt: null },
          data: { revokedAt: now },
        });
        return { rotated: false };
      }

      // Atomic conditional revoke prevents concurrent double-rotation races.
      const revoked = await tx.refreshSession.updateMany({
        where: { id: session.id, revokedAt: null },
        data: { revokedAt: now },
      });

      if (revoked.count !== 1) {
        await tx.refreshSession.updateMany({
          where: { familyId: session.familyId, revokedAt: null },
          data: { revokedAt: now },
        });
        return { rotated: false };
      }

      await tx.refreshSession.create({
        data: {
          userId: session.user.id,
          familyId: session.familyId,
          tokenHash: nextTokenHash,
          expiresAt: nextExpiresAt,
          userAgent: metadata.userAgent?.slice(0, 512),
          ipAddress: metadata.ipAddress?.slice(0, 45),
        },
      });

      return {
        rotated: true,
        user: {
          id: session.user.id,
          email: session.user.email,
          status: session.user.status,
        },
        refreshToken: nextRawRefreshToken,
      };
    });

    if (!outcome.rotated) {
      throw new UnauthorizedException('Unauthorized');
    }

    const accessToken = await this.tokenService.signAccessToken(outcome.user);

    return {
      accessToken,
      refreshToken: outcome.refreshToken,
    };
  }

  async logout(rawRefreshToken: string | undefined): Promise<void> {
    if (!rawRefreshToken) {
      return;
    }

    const tokenHash = this.tokenService.hashRefreshToken(rawRefreshToken);
    await this.prisma.refreshSession.updateMany({
      where: { tokenHash, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  }

  async logoutAll(userId: string): Promise<void> {
    await this.prisma.refreshSession.updateMany({
      where: { userId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  }

  async getCurrentUser(userId: string): Promise<AuthenticatedUser> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, email: true, status: true },
    });

    if (!user || user.status !== AccountStatus.ACTIVE) {
      throw new UnauthorizedException('Unauthorized');
    }

    return user;
  }
}
