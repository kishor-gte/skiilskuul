import { DatabaseConnectionStatus, PrismaService } from '../database/prisma.service';
import { HealthService } from './health.service';

describe('HealthService', () => {
  let checkConnectionMock: jest.Mock<Promise<DatabaseConnectionStatus>, []>;
  let service: HealthService;

  beforeEach(() => {
    checkConnectionMock = jest.fn<Promise<DatabaseConnectionStatus>, []>();
    const prismaMock = {
      checkConnection: checkConnectionMock,
    } as unknown as PrismaService;

    service = new HealthService(prismaMock);
  });

  it('should return ok when database is connected', async () => {
    checkConnectionMock.mockResolvedValue('connected');
    const result = await service.getHealth();
    expect(result.status).toBe('ok');
    expect(result.database).toBe('connected');
  });

  it('should return degraded when database is disconnected', async () => {
    checkConnectionMock.mockResolvedValue('disconnected');
    const result = await service.getHealth();
    expect(result.status).toBe('degraded');
    expect(result.database).toBe('disconnected');
  });
});
