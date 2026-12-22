/**
 * Hard safety guard preventing integration tests from ever connecting to
 * a development, system, or production database.
 */
export function resolveSafeTestDatabaseUrl(): string {
  if (process.env['NODE_ENV'] === 'production') {
    throw new Error('Refusing to run integration tests with NODE_ENV=production.');
  }

  const testDbUrl = process.env['TEST_DATABASE_URL'];
  if (!testDbUrl || testDbUrl.trim().length === 0) {
    throw new Error(
      'TEST_DATABASE_URL must be explicitly set to an isolated *_test PostgreSQL database.',
    );
  }

  const parsed = new URL(testDbUrl);
  const dbName = parsed.pathname.replace(/^\//, '').trim();

  if (!dbName.endsWith('_test')) {
    throw new Error(
      `Refusing to run integration tests against database "${dbName}". Name must end with "_test".`,
    );
  }

  const devDbUrl = process.env['DATABASE_URL'];
  if (devDbUrl) {
    const devParsed = new URL(devDbUrl);
    const devDbName = devParsed.pathname.replace(/^\//, '').trim();
    if (
      devParsed.hostname === parsed.hostname &&
      devParsed.port === parsed.port &&
      devDbName === dbName
    ) {
      throw new Error('Refusing to run integration tests: TEST_DATABASE_URL matches DATABASE_URL.');
    }
  }

  return testDbUrl;
}
