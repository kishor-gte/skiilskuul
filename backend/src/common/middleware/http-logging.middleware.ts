import { Injectable, Logger, NestMiddleware } from '@nestjs/common';
import { NextFunction, Response } from 'express';
import { sanitizeUrlForLogging } from '../logging/sanitize-url.util';
import { RequestWithId } from './request-id.middleware';

/**
 * Logs every completed HTTP request (including global-guard 401s and router 404s)
 * after the response finishes, preserving request IDs and sanitizing URLs.
 */
@Injectable()
export class HttpLoggingMiddleware implements NestMiddleware {
  private readonly logger = new Logger('HTTP');

  use(req: RequestWithId, res: Response, next: NextFunction): void {
    const startedAt = Date.now();
    const path = sanitizeUrlForLogging(req.originalUrl ?? req.url);
    let logged = false;

    const cleanup = (): void => {
      res.removeListener('finish', onFinish);
      res.removeListener('close', onClose);
    };

    const writeLog = (aborted: boolean): void => {
      if (logged) {
        return;
      }
      logged = true;
      cleanup();

      const entry = {
        requestId: req.requestId ?? null,
        method: req.method,
        path,
        statusCode: res.statusCode,
        durationMs: Date.now() - startedAt,
        ...(aborted ? { aborted: true } : {}),
      };

      this.logger.log(JSON.stringify(entry));
    };

    const onFinish = (): void => {
      writeLog(false);
    };

    const onClose = (): void => {
      if (!res.writableEnded) {
        writeLog(true);
      }
    };

    res.once('finish', onFinish);
    res.once('close', onClose);
    next();
  }
}
