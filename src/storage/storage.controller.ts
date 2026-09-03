import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Controller, UseGuards, Post, Body } from '@nestjs/common';
import { StorageService } from './storage.service';
import { GetPresignedUrlDto } from './dto/get-presigned-url.dto';

@UseGuards(JwtAuthGuard)
@Controller('storage')
export class StorageController {
  constructor(private readonly storageService: StorageService) {}

  @Post('presigned-url')
  async getPresignedUrl(@Body() getPresignedUrlDto: GetPresignedUrlDto) {
    return this.storageService.getPresignedUploadUrl(
      getPresignedUrlDto.mimeType,
      getPresignedUrlDto.extension,
      getPresignedUrlDto.fileSize,
    );
  }
}
