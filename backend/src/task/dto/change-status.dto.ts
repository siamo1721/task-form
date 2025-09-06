import { IsEnum, IsNumber } from 'class-validator';

export enum TaskStatus {
  NotWrittenOff = 'Не списано',
  WrittenOff = 'Списано',
  Ignore = 'Игнорировать',
}

export class ChangeStatusDto {
  @IsNumber()
  id: number;
  @IsEnum(TaskStatus, {
    message: 'Статус должен быть одним из: Не списано, Списано, Игнорировать',
  })
  status: TaskStatus;
}
