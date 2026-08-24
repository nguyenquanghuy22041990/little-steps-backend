import { IsString, IsNotEmpty, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class GetPresignedUrlDto {
  @ApiProperty({ example: 'image/jpeg', description: 'MIME type of the file' })
  @IsString()
  @IsNotEmpty()
  mimeType: string;

  @ApiProperty({ example: 'jpg', description: 'File extension without dot' })
  @IsString()
  @IsNotEmpty()
  extension: string;

  @ApiProperty({ example: 5000000, description: 'File size in bytes', required: false })
  @IsNumber()
  @IsOptional()
  fileSize?: number;
}
