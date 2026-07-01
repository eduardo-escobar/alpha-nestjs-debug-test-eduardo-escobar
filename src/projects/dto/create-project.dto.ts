import { IsEnum, IsNumber, IsString, MaxLength, Min, MinLength } from 'class-validator';
import { ProjectStatus } from '../types';

export class CreateProjectDto {
  @IsString()
  @MinLength(3, { message: 'El nombre debe tener al menos 3 caracteres' })
  @MaxLength(100, { message: 'El nombre debe tener menos de 100 caracteres'})
  name: string;

  @IsEnum(ProjectStatus)
  status: ProjectStatus;

  @IsNumber()
  @Min(0)
  budget: number;
}