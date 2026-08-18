import { Test, TestingModule } from '@nestjs/testing';
import { MediaService } from './media.service';
import { PrismaService } from '../prisma/prisma.service';
import { DeepMockProxy, mockDeep } from 'jest-mock-extended';
import { PrismaClient } from '@prisma/client';

describe('MediaService', () => {
  let service: MediaService;
  let prismaMock: DeepMockProxy<PrismaClient>;

  beforeEach(async () => {
    prismaMock = mockDeep<PrismaClient>();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MediaService,
        {
          provide: PrismaService,
          useValue: prismaMock,
        },
      ],
    }).compile();

    service = module.get<MediaService>(MediaService);
  });

  it('should auto-calculate sort_order if not provided', async () => {
    prismaMock.media.count.mockResolvedValue(5);
    prismaMock.media.create.mockResolvedValue({} as any);

    await service.create({
      memory_id: 'mem-123',
      type: 'IMAGE',
      storage_key: 'img.jpg',
      mime_type: 'image/jpeg',
      file_name: 'img.jpg',
      file_size: 1024,
    });

    expect(prismaMock.media.count).toHaveBeenCalledWith({ where: { memory_id: 'mem-123' } });
    expect(prismaMock.media.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          sort_order: 60,
        }),
      }),
    );
  });
});
