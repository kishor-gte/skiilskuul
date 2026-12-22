import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Response } from 'express';
import { sanitizeUrlForLogging } from '../logging/sanitize-url.util';
import { RequestWithId } from '../middleware/request-id.middleware';

export interface ErrorResponseBody {
  success: false;
  error: {
    code: string;
    message: string;
    details: string[] | null;
    requestId: string | null;
    timestamp: string;
  };
}

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<RequestWithId>();

    const isHttpException = exception instanceof HttpException;
    let status = isHttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;

    let message = 'An unexpected error occurred';
    let details: string[] | null = null;
    let code = HttpStatus[status] ?? 'INTERNAL_SERVER_ERROR';

    if (isHttpException) {
      const exceptionResponse = exception.getResponse();

      if (typeof exceptionResponse === 'string') {
        message = exceptionResponse;
      } else if (typeof exceptionResponse === 'object' && exceptionResponse !== null) {
        const resObj = exceptionResponse as Record<string, unknown>;
        if (Array.isArray(resObj['message'])) {
          message = 'Validation failed';
          details = resObj['message'].map(String);
          code = 'VALIDATION_ERROR';
        } else if (typeof resObj['message'] === 'string') {
          message = resObj['message'];
        }
        if (typeof resObj['error'] === 'string' && code !== 'VALIDATION_ERROR') {
          code = resObj['error'].toUpperCase().replace(/\s+/g, '_');
        }
      }
    } else if (typeof exception === 'object' && exception !== null) {
      // Handle Express body-parser / http-errors (e.g. 413 Payload Too Large, malformed JSON 400)
      const errObj = exception as Record<string, unknown>;
      const rawStatus =
        typeof errObj['status'] === 'number'
          ? errObj['status']
          : typeof errObj['statusCode'] === 'number'
            ? errObj['statusCode']
            : undefined;

      if (rawStatus === Number(HttpStatus.PAYLOAD_TOO_LARGE)) {
        status = HttpStatus.PAYLOAD_TOO_LARGE;
        code = 'PAYLOAD_TOO_LARGE';
        message = 'Request payload exceeds the maximum allowed size';
      } else if (
        rawStatus === Number(HttpStatus.BAD_REQUEST) &&
        errObj['type'] === 'entity.parse.failed'
      ) {
        status = HttpStatus.BAD_REQUEST;
        code = 'BAD_REQUEST';
        message = 'Malformed JSON request body';
      }
    }

    const requestId = request.requestId ?? null;
    const path = sanitizeUrlForLogging(request.originalUrl ?? request.url);

    if (status >= Number(HttpStatus.INTERNAL_SERVER_ERROR)) {
      const logEntry = JSON.stringify({
        requestId,
        method: request.method,
        path,
        statusCode: status,
        code,
      });
      this.logger.error(logEntry, exception instanceof Error ? exception.stack : String(exception));
    }

    const body: ErrorResponseBody = {
      success: false,
      error: {
        code,
        message,
        details,
        requestId,
        timestamp: new Date().toISOString(),
      },
    };

    response.status(status).json(body);
  }
}
