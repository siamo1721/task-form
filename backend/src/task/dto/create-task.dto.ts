import { IsEnum, IsString, Matches } from 'class-validator';
import { TaskStatus } from './change-status.dto';

export class CreateTaskDto {
  @IsString({ message: 'Название задачи должно быть строкой' })
  readonly description: string;
  @Matches(/^\d{2}\.\d{2}\.\d{4} \d{2}:\d{2}$/, {
    message: 'Используйте формат ДД.ММ.ГГГГ ЧЧ:ММ.',
  })
  @IsString({ message: 'Начальное время должно быть строкой' })
  readonly startDate: string;
  @Matches(/^\d{2}\.\d{2}\.\d{4} \d{2}:\d{2}$/, {
    message: 'Используйте формат ДД.ММ.ГГГГ ЧЧ:ММ.',
  })
  @IsString({ message: 'Конечное время должно быть строкой' })
  readonly endDate: string;
  @Matches(
    /^(\d{1,2}д(?:\s+(?=\d{1,2}[чм]))?)?(\d{1,2}ч(?:\s+(?=\d{1,2}м))?)?(\d{1,2}м)?$/,
    { message: 'Используйте формат: 1д 2ч 30м или 3ч 15м, или 30м.' },
  )
  @IsString({ message: 'Потраченное время должно быть строкой' })
  readonly timeSpent: string;
  @IsString({ message: 'Ссылка на задачу должна быть строкой' })
  readonly taskLink: string;
  @IsEnum(TaskStatus, {
    message: 'Статус должен быть одним из: Не списано, Списано, Игнорировать',
  })
  readonly status: TaskStatus;
  readonly project: {
    id: number;
    name: string;
  };
}
