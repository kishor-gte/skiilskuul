import { ForbiddenException, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request, Response } from 'express';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { TokenService } from './token.service';

describe('AuthController', () => {
  let controller: AuthController;
  let authServiceMock: {
    login: jest.Mock;
    refresh: jest.Mock;
    logout: jest.Mock;
    logoutAll: jest.Mock;
    getCurrentUser: jest.Mock;
  };
  let setHeaderMock: jest.Mock;
  let cookieMock: jest.Mock;
  let clearCookieMock: jest.Mock;
  let response: Response;

  beforeEach(() => {
    authServiceMock = {
      login: jest.fn(),
      refresh: jest.fn(),
      logout: jest.fn().mockResolvedValue(undefined),
      logoutAll: jest.fn().mockResolvedValue(undefined),
      getCurrentUser: jest.fn(),
    };
    const tokenServiceMock = {
      getRefreshCookieMaxAgeMs: jest.fn().mockReturnValue(604_800_000),
    } as unknown as TokenService;
    const configService = new ConfigService({
      NODE_ENV: 'development',
      CORS_ORIGINS: 'http://localhost:3000',
      REFRESH_COOKIE_NAME: 'refresh_token',
      COOKIE_SAME_SITE: 'lax',
      COOKIE_SECURE: false,
    });

    controller = new AuthController(
      authServiceMock as unknown as AuthService,
      tokenServiceMock,
      configService,
    );

    setHeaderMock = jest.fn();
    cookieMock = jest.fn();
    clearCookieMock = jest.fn();
    response = {
      setHeader: setHeaderMock,
      cookie: cookieMock,
      clearCookie: clearCookieMock,
    } as unknown as Response;
  });

  function makeReq(
    headers: Record<string, string> = {},
    cookies: Record<string, string> = {},
  ): Request {
    return {
      header: (name: string): string | undefined => headers[name.toLowerCase()],
      cookies,
      ip: '127.0.0.1',
    } as unknown as Request;
  }

  it('should reject disallowed Origin header on refresh', async () => {
    const req = makeReq({ origin: 'https://evil.example.com' }, { refresh_token: 'abc' });
    await expect(controller.refresh(req, response)).rejects.toThrow(ForbiddenException);
  });

  it('should reject disallowed Referer header when Origin is absent on logout', async () => {
    const req = makeReq({ referer: 'https://evil.example.com/attack' });
    await expect(controller.logout(req, response)).rejects.toThrow(ForbiddenException);
  });

  it('should throw UnauthorizedException when refresh cookie is missing', async () => {
    const req = makeReq({ origin: 'http://localhost:3000' }, {});
    await expect(controller.refresh(req, response)).rejects.toThrow(UnauthorizedException);
    expect(setHeaderMock).toHaveBeenCalledWith('Cache-Control', 'no-store');
  });

  it('should revoke session and clear cookie with matching attributes on logout', async () => {
    const req = makeReq({ origin: 'http://localhost:3000' }, { refresh_token: 'raw-tok' });
    const result = await controller.logout(req, response);

    expect(result).toEqual({ loggedOut: true });
    expect(authServiceMock.logout).toHaveBeenCalledWith('raw-tok');
    expect(clearCookieMock).toHaveBeenCalledWith('refresh_token', {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
      path: '/api/v1/auth',
    });
  });
});
