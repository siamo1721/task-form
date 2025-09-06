export type StatusOption = 'По статусу' | 'Списано' | 'Не списано' | 'Игнорировать';
export type DateOption = 'По дате' | 'Дата (Старые первые)' | 'Дата (Новые первые)';

export const StatusOptions: StatusOption[] = [
  'По статусу',
  'Списано',
  'Не списано',
  'Игнорировать',
];
export const DateOptions: DateOption[] = ['Дата (Новые первые)', 'Дата (Старые первые)', 'По дате'];
