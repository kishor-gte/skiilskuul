import { sanitizeUrlForLogging } from './sanitize-url.util';

describe('sanitizeUrlForLogging', () => {
  it('should leave URLs without query strings unchanged', () => {
    expect(sanitizeUrlForLogging('/api/v1/health')).toBe('/api/v1/health');
  });

  it('should redact sensitive query parameters', () => {
    const result = sanitizeUrlForLogging('/api/v1/test?page=2&token=abc123&password=secret');
    expect(result).toContain('page=2');
    expect(result).toContain('token=%5BREDACTED%5D');
    expect(result).toContain('password=%5BREDACTED%5D');
    expect(result).not.toContain('abc123');
    expect(result).not.toContain('secret');
  });
});
