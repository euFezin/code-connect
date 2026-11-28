import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsIn, IsOptional, IsString, MaxLength } from 'class-validator';

export class PostsQueryDto {
  @ApiPropertyOptional({
    description: 'Busca por termos em título, conteúdo e tags no backend',
  })
  @IsOptional()
  @IsString()
  @MaxLength(200)
  search?: string;

  @ApiPropertyOptional({ enum: ['recent', 'oldest'], default: 'recent' })
  @Transform(({ value }) => value ?? 'recent')
  @IsIn(['recent', 'oldest'])
  sort: 'recent' | 'oldest' = 'recent';
}
