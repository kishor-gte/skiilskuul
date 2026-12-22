import { randomUUID } from 'crypto';
import { INestApplication } from '@nestjs/common';
import { AccountStatus } from '@prisma/client';
import request from 'supertest';
import { Server } from 'http';
import { PrismaService } from '../src/modules/database/prisma.service';
import { createTestApp, TEST_CORS_ORIGIN } from './utils/create-test-app';

describe('HTTP Infrastructure & Database Constraints (e2e)', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let httpServer: Server;
  const createdUserIds: string[] = [];

  beforeAll(async () => {
    const ctx = await createTestApp({ bodyLimit: '16kb' });
    app = ctx.app;
    prisma = ctx.moduleRef.get(PrismaService);
    httpServer = app.getHttpServer() as Server;
  });

  afterAll(async () => {
    if (createdUserIds.length > 0) {
      await prisma.user.deleteMany({ where: { id: { in: createdUserIds } } });
    }
    await app.close();
  });

  it('generates and propagates x-request-id header', async () => {
    const generated = await request(httpServer).get('/api/v1/health/live').expect(200);
    expect(generated.headers['x-request-id']).toBeTruthy();

    const customId = `trace-${randomUUID()}`;
    const echoed = await request(httpServer)
      .get('/api/v1/health/live')
      .set('x-request-id', customId)
      .expect(200);
    expect(echoed.headers['x-request-id']).toBe(customId);
  });

  it('sets Helmet security headers and enforces CORS allowlist', async () => {
    const allowed = await request(httpServer)
      .get('/api/v1/health/live')
      .set('Origin', TEST_CORS_ORIGIN)
      .expect(200);

    expect(allowed.headers['x-content-type-options']).toBe('nosniff');
    expect(allowed.headers['access-control-allow-origin']).toBe(TEST_CORS_ORIGIN);

    const disallowed = await request(httpServer)
      .get('/api/v1/health/live')
      .set('Origin', 'https://evil.example.com')
      .expect(200);
    expect(disallowed.headers['access-control-allow-origin']).toBeUndefined();
  });

  it('rejects unexpected DTO properties with standardized VALIDATION_ERROR envelope', async () => {
    const res = await request(httpServer)
      .post('/api/v1/auth/login')
      .send({ email: 'user@example.com', password: 'Password!1', extraField: 'nope' })
      .expect(400);

    const body = res.body as {
      success: boolean;
      error: { code: string; details: string[]; requestId: string };
    };
    expect(body.success).toBe(false);
    expect(body.error.code).toBe('VALIDATION_ERROR');
    expect(body.error.requestId).toBeTruthy();
    expect(body.error.details.length).toBeGreaterThan(0);
  });

  it('returns standardized 404 envelope with requestId for unknown routes', async () => {
    const res = await request(httpServer).get('/api/v1/does-not-exist').expect(404);
    const body = res.body as { success: boolean; error: { requestId: string } };
    expect(body.success).toBe(false);
    expect(body.error.requestId).toBeTruthy();
  });

  it('rejects oversized request bodies exceeding BODY_LIMIT', async () => {
    const oversized = 'a'.repeat(32 * 1024);
    await request(httpServer).post('/api/v1/auth/login').send({ payload: oversized }).expect(413);
  });

  it('enforces unique email constraint and FK cascade delete on refresh_sessions', async () => {
    const email = `db-${randomUUID()}@example.test`;
    const user = await prisma.user.create({
      data: { email, passwordHash: 'placeholder-hash', status: AccountStatus.PENDING },
    });
    createdUserIds.push(user.id);

    await expect(
      prisma.user.create({
        data: { email, passwordHash: 'placeholder-hash-2', status: AccountStatus.PENDING },
      }),
    ).rejects.toMatchObject({ code: 'P2002' });

    const session = await prisma.refreshSession.create({
      data: {
        userId: user.id,
        familyId: randomUUID(),
        tokenHash: randomUUID().replace(/-/g, '').padEnd(64, '0'),
        expiresAt: new Date(Date.now() + 60_000),
      },
    });

    await prisma.user.delete({ where: { id: user.id } });
    const remaining = await prisma.refreshSession.findUnique({ where: { id: session.id } });
    expect(remaining).toBeNull();
  });
});
