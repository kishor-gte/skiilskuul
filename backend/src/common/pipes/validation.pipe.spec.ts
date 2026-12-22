import { BadRequestException, ValidationPipe } from '@nestjs/common';
import { PaginationQueryDto } from '../dto/pagination-query.dto';

describe('Global ValidationPipe configuration', () => {
  const pipe = new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
    stopAtFirstError: false,
  });

  it('should transform valid query strings into typed DTO values', async () => {
    const result = (await pipe.transform(
      { page: '2', limit: '50' },
      { type: 'query', metatype: PaginationQueryDto },
    )) as PaginationQueryDto;

    expect(result).toBeInstanceOf(PaginationQueryDto);
    expect(result.page).toBe(2);
    expect(result.limit).toBe(50);
  });

  it('should reject unexpected properties when forbidNonWhitelisted is enabled', async () => {
    await expect(
      pipe.transform(
        { page: '1', limit: '10', injectedField: 'boom' },
        { type: 'query', metatype: PaginationQueryDto },
      ),
    ).rejects.toThrow(BadRequestException);
  });

  it('should reject values outside allowed constraints', async () => {
    await expect(
      pipe.transform({ page: '0', limit: '500' }, { type: 'query', metatype: PaginationQueryDto }),
    ).rejects.toThrow(BadRequestException);
  });
});
