const SENSITIVE_QUERY_KEYS = new Set([
  'password',
  'passwd',
  'token',
  'access_token',
  'refresh_token',
  'secret',
  'apikey',
  'api_key',
  'authorization',
]);

/**
 * Strips sensitive query parameters from a request URL before logging.
 */
export function sanitizeUrlForLogging(rawUrl: string): string {
  const queryIndex = rawUrl.indexOf('?');
  if (queryIndex === -1) {
    return rawUrl;
  }

  const path = rawUrl.slice(0, queryIndex);
  const queryString = rawUrl.slice(queryIndex + 1);
  const params = new URLSearchParams(queryString);

  for (const key of Array.from(params.keys())) {
    if (SENSITIVE_QUERY_KEYS.has(key.toLowerCase())) {
      params.set(key, '[REDACTED]');
    }
  }

  const sanitizedQuery = params.toString();
  return sanitizedQuery.length > 0 ? `${path}?${sanitizedQuery}` : path;
}
