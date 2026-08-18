import { IsOptional, IsString, IsUUID, IsNumber } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateMediaDto {
  @ApiProperty()
  @IsUUID()
  memory_id: string;

  @ApiProperty({ description: 'IMAGE or VIDEO' })
  @IsString()
  type: string;

  @ApiProperty()
  @IsString()
  storage_key: string;

  @ApiProperty()
  @IsString()
  mime_type: string;

  @ApiProperty()
  @IsString()
  file_name: string;

  @ApiProperty()
  @IsNumber()
  file_size: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  width?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  height?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  duration?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  sort_order?: number;
}
