import { IsString } from 'class-validator';

export class CreateProjectDto {
  @IsString({ message: 'Название проекта должно быть строкой' })
  name: string;
}
