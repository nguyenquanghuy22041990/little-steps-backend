import { IsOptional, IsString, IsDateString, IsUUID } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateJourneyDto {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000', description: 'User ID (mocked for V1)' })
  @IsUUID()
  user_id: string;

  @ApiProperty({ example: 'My First Child', description: 'Title of the journey' })
  @IsString()
  title: string;

  @ApiPropertyOptional({ example: 'Documenting the growth of my baby', description: 'Journey description' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ example: '2025-01-01', description: 'Start date' })
  @IsOptional()
  @IsDateString()
  start_date?: string;

  @ApiPropertyOptional({ example: '2026-01-01', description: 'End date' })
  @IsOptional()
  @IsDateString()
  end_date?: string;
}
