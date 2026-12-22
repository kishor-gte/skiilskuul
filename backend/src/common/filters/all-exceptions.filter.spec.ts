import { ArgumentsHost, BadRequestException, HttpStatus, NotFoundException } from '@nestjs/common';
import { AllExceptionsFilter, ErrorResponseBody } from './all-exceptions.filter';

describe('AllExceptionsFilter', () => {
  let filter: AllExceptionsFilter;
  let statusMock: jest.Mock<{ json: jest.Mock<void, [ErrorResponseBody]> }, [number]>;
  let jsonMock: jest.Mock<void, [ErrorResponseBody]>;
  let host: ArgumentsHost;

  beforeEach(() => {
    filter = new AllExceptionsFilter();
    jsonMock = jest.fn<void, [ErrorResponseBody]>();
    statusMock = jest
      .fn<{ json: jest.Mock<void, [ErrorResponseBody]> }, [number]>()
      .mockReturnValue({
        json: jsonMock,
      });

    host = {
      switchToHttp: () => ({
        getResponse: (): { status: typeof statusMock } => ({ status: statusMock }),
        getRequest: (): {
          method: string;
          url: string;
          originalUrl: string;
          requestId: string;
        } => ({
          method: 'GET',
          url: '/api/v1/test',
          originalUrl: '/api/v1/test',
          requestId: 'req-123',
        }),
      }),
    } as unknown as ArgumentsHost;
  });

  it('should format standard NestJS HttpException with requestId', () => {
    filter.catch(new NotFoundException('Item not found'), host);

    expect(statusMock).toHaveBeenCalledWith(HttpStatus.NOT_FOUND);
    const body = jsonMock.mock.calls[0][0];
    expect(body.success).toBe(false);
    expect(body.error.code).toBe('NOT_FOUND');
    expect(body.error.message).toBe('Item not found');
    expect(body.error.requestId).toBe('req-123');
    expect(body.error.details).toBeNull();
  });

  it('should format validation errors consistently', () => {
    filter.catch(
      new BadRequestException({
        message: ['page must not be less than 1', 'property extra should not exist'],
        error: 'Bad Request',
      }),
      host,
    );

    expect(statusMock).toHaveBeenCalledWith(HttpStatus.BAD_REQUEST);
    const body = jsonMock.mock.calls[0][0];
    expect(body.error.code).toBe('VALIDATION_ERROR');
    expect(body.error.message).toBe('Validation failed');
    expect(body.error.details).toEqual([
      'page must not be less than 1',
      'property extra should not exist',
    ]);
  });

  it('should hide internal error details for unexpected exceptions', () => {
    const loggerSpy = jest
      .spyOn(
        (filter as unknown as { logger: { error: (...args: unknown[]) => void } }).logger,
        'error',
      )
      .mockImplementation(() => undefined);

    filter.catch(new Error('secret database password leaked'), host);

    expect(statusMock).toHaveBeenCalledWith(HttpStatus.INTERNAL_SERVER_ERROR);
    const body = jsonMock.mock.calls[0][0];
    expect(body.error.code).toBe('INTERNAL_SERVER_ERROR');
    expect(body.error.message).toBe('An unexpected error occurred');
    expect(body.error.requestId).toBe('req-123');
    expect(JSON.stringify(body)).not.toContain('secret database password');
    expect(loggerSpy).toHaveBeenCalledTimes(1);

    loggerSpy.mockRestore();
  });
});
