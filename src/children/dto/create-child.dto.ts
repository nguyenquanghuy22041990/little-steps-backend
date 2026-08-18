import { IsOptional, IsString, IsDateString, IsUUID } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateChildDto {
  @ApiProperty({ description: 'Associated Journey ID' })
  @IsUUID()
  journey_id: string;

  @ApiProperty({ description: 'Child Name' })
  @IsString()
  name: string;

  @ApiProperty({ description: 'Child Birthday (YYYY-MM-DD)' })
  @IsDateString()
  birthday: string;

  @ApiPropertyOptional({ description: 'Avatar Storage Key' })
  @IsOptional()
  @IsString()
  avatar_storage_key?: string;
}
