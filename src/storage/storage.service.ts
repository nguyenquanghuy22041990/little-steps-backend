import { Injectable, InternalServerErrorException, BadRequestException } from '@nestjs/common';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import * as crypto from 'crypto';

@Injectable()
export class StorageService {
  private s3Client: S3Client;
  private bucketName: string;

  constructor() {
    this.bucketName = process.env.MINIO_BUCKET || 'littlesteps-media';
    this.s3Client = new S3Client({
      endpoint: process.env.MINIO_ENDPOINT || 'http://localhost:9000',
      region: 'us-east-1',
      credentials: {
        accessKeyId: process.env.MINIO_ACCESS_KEY || 'littlesteps_minio',
        secretAccessKey: process.env.MINIO_SECRET_KEY || 'littlesteps_minio_password',
      },
      forcePathStyle: true,
    });
  }

  async getPresignedUploadUrl(mimeType: string, extension: string, fileSize?: number): Promise<{ uploadUrl: string; storageKey: string }> {
    if (fileSize) {
      const isVideo = mimeType.startsWith('video/');
      const maxLimit = isVideo ? 50 * 1024 * 1024 : 10 * 1024 * 1024; // 50MB for video, 10MB for images
      
      if (fileSize > maxLimit) {
        throw new BadRequestException(`File size exceeds the maximum limit of ${maxLimit / (1024 * 1024)}MB`);
      }
    }

    try {
      const storageKey = `${crypto.randomUUID()}.${extension}`;
      const command = new PutObjectCommand({
        Bucket: this.bucketName,
        Key: storageKey,
        ContentType: mimeType,
      });

      const uploadUrl = await getSignedUrl(this.s3Client, command, { expiresIn: 3600 });
      return { uploadUrl, storageKey };
    } catch (error) {
      console.error('Error generating presigned URL:', error);
      throw new InternalServerErrorException('Could not generate presigned URL');
    }
  }
}
