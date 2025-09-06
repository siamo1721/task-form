import { parseDateTime, parseTimeSpent } from '@/utils/parsers/parsersDateTime.ts';

export function validStartTask(startTaskDate: string) {
  const parsed = parseDateTime(startTaskDate);
  if (!parsed) {
    return 'Некорректная дата начала задачи. Используйте формат ДД.ММ.ГГГГ ЧЧ:ММ.';
  }
  return null;
}

export function validEndTask(endTaskDate: string) {
  const parsed = parseDateTime(endTaskDate);
  if (!parsed) {
    return 'Некорректная дата окончания задачи. Используйте формат ДД.ММ.ГГГГ ЧЧ:ММ.';
  }
  return null;
}

export function checkRangeDate(startTaskDate: string, endTaskDate: string) {
  const start = parseDateTime(startTaskDate);
  const end = parseDateTime(endTaskDate);
  if (start && end && start >= end) {
    return 'Дата начала и окончания задачи не могут быть одинаковыми или больше.';
  }
  return null;
}

export function validTimeSpent(timeSpent: string) {
  const parsed = parseTimeSpent(timeSpent);
  if (!parsed) {
    return 'Некорректный формат времени. Используйте формат: 1д 2ч 30м или 3ч 15м, или 30м.';
  }
  return null;
}
