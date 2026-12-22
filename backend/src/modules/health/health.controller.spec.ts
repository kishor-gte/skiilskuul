import { ServiceUnavailableException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { HealthController } from './health.controller';
import { HealthService } from './health.service';
import { DatabaseConnectionStatus, PrismaService } from '../database/prisma.service';

describe('HealthController', () => {
  let controller: HealthController;
  let checkConnectionMock: jest.Mock<Promise<DatabaseConnectionStatus>>;

  beforeEach(async () => {
    checkConnectionMock = jest.fn<Promise<DatabaseConnectionStatus>, []>();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [HealthController],
      providers: [
        HealthService,
        {
          provide: PrismaService,
          useValue: {
            checkConnection: checkConnectionMock,
          },
        },
      ],
    }).compile();

    controller = module.get<HealthController>(HealthController);
  });

  it('should return ok status when database is not configured', async () => {
    checkConnectionMock.mockResolvedValue('not_configured');

    const result = await controller.check();

    expect(result.status).toBe('ok');
    expect(result.service).toBe('skillskuul-backend');
    expect(result.database).toBe('not_configured');
    expect(typeof result.uptimeSeconds).toBe('number');
  });

  it('should return ok status when database is connected', async () => {
    checkConnectionMock.mockResolvedValue('connected');

    const result = await controller.check();

    expect(result.status).toBe('ok');
    expect(result.database).toBe('connected');
  });

  it('should return degraded status when database is disconnected', async () => {
    checkConnectionMock.mockResolvedValue('disconnected');

    const result = await controller.check();

    expect(result.status).toBe('degraded');
    expect(result.database).toBe('disconnected');
  });

  it('should report liveness without querying database', () => {
    const result = controller.live();

    expect(result.status).toBe('ok');
    expect(result.service).toBe('skillskuul-backend');
    expect(checkConnectionMock).not.toHaveBeenCalled();
  });

  it('should return ready when database is connected and throw 503 when disconnected', async () => {
    checkConnectionMock.mockResolvedValueOnce('connected');
    await expect(controller.ready()).resolves.toMatchObject({
      status: 'ok',
      database: 'connected',
    });

    checkConnectionMock.mockResolvedValueOnce('disconnected');
    await expect(controller.ready()).rejects.toThrow(ServiceUnavailableException);
  });
});
