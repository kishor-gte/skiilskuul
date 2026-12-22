import 'reflect-metadata';
import { isSwaggerEnabled, NodeEnvironment, validateEnvironment } from './env.validation';

describe('validateEnvironment', () => {
  it('should apply safe defaults in development', () => {
    const result = validateEnvironment({});

    expect(result.NODE_ENV).toBe(NodeEnvironment.Development);
    expect(result.PORT).toBe(4000);
    expect(result.API_PREFIX).toBe('api');
    expect(result.BODY_LIMIT).toBe('1mb');
    expect(result.THROTTLE_TTL_MS).toBe(60_000);
    expect(result.THROTTLE_LIMIT).toBe(100);
  });

  it('should parse SWAGGER_ENABLED string values properly', () => {
    expect(validateEnvironment({ SWAGGER_ENABLED: 'false' }).SWAGGER_ENABLED).toBe(false);
    expect(validateEnvironment({ SWAGGER_ENABLED: 'true' }).SWAGGER_ENABLED).toBe(true);
  });

  it('should reject invalid PORT values', () => {
    expect(() => validateEnvironment({ PORT: '99999' })).toThrow(/Environment validation failed/);
  });

  it('should fail fast in production when DATABASE_URL is missing', () => {
    expect(() =>
      validateEnvironment({
        NODE_ENV: 'production',
        CORS_ORIGINS: 'https://skillskuul.example.com',
      }),
    ).toThrow(/DATABASE_URL is required in production/);
  });

  it('should fail fast in production when JWT_ACCESS_SECRET is missing', () => {
    expect(() =>
      validateEnvironment({
        NODE_ENV: 'production',
        DATABASE_URL: 'postgresql://user:pass@localhost:5432/skillskuul',
        CORS_ORIGINS: 'https://skillskuul.example.com',
      }),
    ).toThrow(/JWT_ACCESS_SECRET/);
  });

  it('should fail fast in production when CORS_ORIGINS contains wildcard', () => {
    expect(() =>
      validateEnvironment({
        NODE_ENV: 'production',
        DATABASE_URL: 'postgresql://user:pass@localhost:5432/skillskuul',
        JWT_ACCESS_SECRET: 'test-production-secret-at-least-32-chars-long',
        CORS_ORIGINS: '*',
      }),
    ).toThrow(/must not contain wildcard/);
  });

  it('should pass in production with required settings', () => {
    const result = validateEnvironment({
      NODE_ENV: 'production',
      DATABASE_URL: 'postgresql://user:pass@localhost:5432/skillskuul',
      JWT_ACCESS_SECRET: 'test-production-secret-at-least-32-chars-long',
      CORS_ORIGINS: 'https://skillskuul.example.com',
    });

    expect(result.NODE_ENV).toBe(NodeEnvironment.Production);
    expect(isSwaggerEnabled(result.NODE_ENV, result.SWAGGER_ENABLED)).toBe(false);
  });

  it('should enable Swagger by default in development and respect explicit override', () => {
    expect(isSwaggerEnabled(NodeEnvironment.Development, undefined)).toBe(true);
    expect(isSwaggerEnabled(NodeEnvironment.Development, false)).toBe(false);
    expect(isSwaggerEnabled(NodeEnvironment.Production, true)).toBe(true);
  });
});
