import { Test, TestingModule } from '@nestjs/testing';
import { MilestonesService } from './milestones.service';
import { PrismaService } from '../prisma/prisma.service';
import { DeepMockProxy, mockDeep } from 'jest-mock-extended';
import { PrismaClient } from '@prisma/client';

describe('MilestonesService', () => {
  let service: MilestonesService;
  let prismaMock: DeepMockProxy<PrismaClient>;

  beforeEach(async () => {
    prismaMock = mockDeep<PrismaClient>();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MilestonesService,
        {
          provide: PrismaService,
          useValue: prismaMock,
        },
      ],
    }).compile();

    service = module.get<MilestonesService>(MilestonesService);
  });

  it('should auto-calculate sort_order if not provided', async () => {
    prismaMock.milestone.count.mockResolvedValue(2);
    prismaMock.milestone.create.mockResolvedValue({} as any);

    await service.create({
      journey_id: '123',
      title: 'First Step',
      occurred_at: '2025-01-01',
    });

    expect(prismaMock.milestone.count).toHaveBeenCalledWith({ where: { journey_id: '123' } });
    expect(prismaMock.milestone.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          sort_order: 30,
        }),
      }),
    );
  });

  it('should use provided sort_order', async () => {
    prismaMock.milestone.create.mockResolvedValue({} as any);

    await service.create({
      journey_id: '123',
      title: 'First Step',
      occurred_at: '2025-01-01',
      sort_order: 15,
    });

    expect(prismaMock.milestone.count).not.toHaveBeenCalled();
    expect(prismaMock.milestone.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          sort_order: 15,
        }),
      }),
    );
  });
});
