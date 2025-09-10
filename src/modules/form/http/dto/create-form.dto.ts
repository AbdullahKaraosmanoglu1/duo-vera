import { IsString, MinLength, IsOptional } from 'class-validator';

export class CreateFormDto {
  @IsString()
  @MinLength(1)
  name!: string;

  @IsOptional()
  schema?: unknown;
}
