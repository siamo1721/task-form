import axios from 'axios';
import type { TaskType } from '@/types/TaskType.ts';

const api = axios.create({
  baseURL: 'http://localhost:3000/task',
  headers: {
    'Content-Type': 'application/json',
  },
});
export default {
  getAllTasks: () => api.get(''),
  createTasks: (task: TaskType) => api.post('', task),
  updateStatus: (id: number | undefined, status: 'Не списано' | 'Списано' | 'Игнорировать') =>
    api.patch('', [{ id, status }]),
};
