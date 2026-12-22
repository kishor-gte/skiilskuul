import { EventEmitter } from 'events';
import { NextFunction, Response } from 'express';
import { HttpLoggingMiddleware } from './http-logging.middleware';
import { RequestWithId } from './request-id.middleware';

interface MockResponse extends EventEmitter {
  statusCode: number;
  writableEnded: boolean;
}

describe('HttpLoggingMiddleware', () => {
  let middleware: HttpLoggingMiddleware;
  let logSpy: jest.SpyInstance<void, [string]>;

  beforeEach(() => {
    middleware = new HttpLoggingMiddleware();
    logSpy = jest
      .spyOn((middleware as unknown as { logger: { log: (msg: string) => void } }).logger, 'log')
      .mockImplementation(() => undefined);
  });

  afterEach(() => {
    logSpy.mockRestore();
  });

  function createRequest(originalUrl = '/api/v1/auth/me?token=secret'): RequestWithId {
    return {
      method: 'GET',
      url: originalUrl,
      originalUrl,
      requestId: 'req-mw-1',
    } as unknown as RequestWithId;
  }

  function createResponse(statusCode = 200): MockResponse {
    return Object.assign(new EventEmitter(), {
      statusCode,
      writableEnded: false,
    });
  }

  it('should log final status code (e.g. 401 from guard) on finish without duplicate logs', () => {
    const req = createRequest();
    const res = createResponse(200);
    const next: NextFunction = jest.fn();

    middleware.use(req, res as unknown as Response, next);
    expect(next).toHaveBeenCalledTimes(1);

    res.statusCode = 401;
    res.writableEnded = true;
    res.emit('finish');
    res.emit('close');

    expect(logSpy).toHaveBeenCalledTimes(1);
    const logged = JSON.parse(logSpy.mock.calls[0][0]) as Record<string, unknown>;
    expect(logged['statusCode']).toBe(401);
    expect(logged['requestId']).toBe('req-mw-1');
    expect(String(logged['path'])).not.toContain('secret');
    expect(res.listenerCount('finish')).toBe(0);
    expect(res.listenerCount('close')).toBe(0);
  });

  it('should log aborted connections when close fires before finish', () => {
    const req = createRequest('/api/v1/health/live');
    const res = createResponse(200);
    const next: NextFunction = jest.fn();

    middleware.use(req, res as unknown as Response, next);
    res.writableEnded = false;
    res.emit('close');

    expect(logSpy).toHaveBeenCalledTimes(1);
    const logged = JSON.parse(logSpy.mock.calls[0][0]) as Record<string, unknown>;
    expect(logged['aborted']).toBe(true);
  });
});
