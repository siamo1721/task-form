import type { ProjectType } from '@/types/ProjectType.ts';

export const VALID_STATUSES = ['Не списано', 'Списано', 'Игнорировать'];
export type TaskType = {
  id?: number;
  description: string;
  startDate: string;
  endDate: string;
  timeSpent: string;
  taskLink: string;
  status: 'Не списано' | 'Списано' | 'Игнорировать';
  project: ProjectType;
};
