import { Test, TestingModule } from '@nestjs/testing';
import { StorageService } from './storage.service';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

jest.mock('@aws-sdk/s3-request-presigner', () => ({
  getSignedUrl: jest.fn(),
}));

describe('StorageService', () => {
  let service: StorageService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [StorageService],
    }).compile();

    service = module.get<StorageService>(StorageService);
  });

  it('should return uploadUrl and storageKey', async () => {
    (getSignedUrl as jest.Mock).mockResolvedValue('http://mock-presigned-url.com');

    const result = await service.getPresignedUploadUrl('image/jpeg', 'jpg');

    expect(result).toHaveProperty('uploadUrl', 'http://mock-presigned-url.com');
    expect(result).toHaveProperty('storageKey');
    expect(result.storageKey).toMatch(/\.jpg$/);
    expect(getSignedUrl).toHaveBeenCalled();
  });
});
