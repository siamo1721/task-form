import { defineStore } from 'pinia';
import type { ProjectType } from '@/types/ProjectType.ts';
import { toNowDateTime } from '@/utils/toNowDate.ts';
import { parseDateTime, parseTimeSpent } from '@/utils/parsers/parsersDateTime.ts';
import apiTask from '@/api/ApiTask.ts';
import { TaskFormValidationStore } from '@/stores/TaskFormValidationStore.ts';
import { TaskStore } from '@/stores/TaskStore.ts';
import type { TaskType } from '@/types/TaskType.ts';

type TaskFormState = {
  startDate: string;
  endDate: string;
  timeSpent: string;
  taskLink: string;
  description: string;
  selectedProject: null | ProjectType;
  status: 'Не списано' | 'Списано' | 'Игнорировать';
};

export const TaskFormStore = defineStore('TaskFormStore', {
  state: (): TaskFormState => ({
    startDate: toNowDateTime(),
    endDate: '',
    description: '',
    selectedProject: null,
    taskLink: '',
    timeSpent: '',
    status: 'Не списано',
  }),
  actions: {
    clearForm() {
      this.startDate = toNowDateTime();
      this.endDate = '';
      this.timeSpent = '';
      this.taskLink = '';
      this.description = '';
      this.selectedProject = null;
    },
    async addTask(task: TaskType) {
      const taskFormValidationStore = TaskFormValidationStore();
      if (!taskFormValidationStore.validateAll() || this.selectedProject === null) {
        return;
      }
      try {
        const taskStore = TaskStore();
        const response = await apiTask.createTasks(task);
        taskStore.tasks.push(response.data);
        return response;
      } catch (error) {
        console.error(error);
      }finally {
        this.clearForm();
      }
    },
    countEndTaskTimeByTimeSpent(timeSpent: string) {
      const start = parseDateTime(this.startDate);
      const timeSpentMs = parseTimeSpent(timeSpent);
      if (timeSpentMs && start) {
        const end = new Date(start.getTime() + timeSpentMs);
        this.endDate = end
          .toLocaleString('ru-RU', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
          })
          .replace(',', '');
      }
      return timeSpentMs + timeSpent;
    },
    countTimeSpent() {
      const start = parseDateTime(this.startDate);
      const end = parseDateTime(this.endDate);
      if (start && end) {
        const timeSpent = end.getTime() - start.getTime();
        const days = Math.floor(timeSpent / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeSpent % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeSpent % (1000 * 60 * 60)) / (1000 * 60));

        const times = [];
        if (days > 0) {
          times.push(`${days}д`);
        }
        if (hours > 0) {
          times.push(`${hours}ч`);
        }
        if (minutes > 0) {
          times.push(`${minutes}м`);
        }
        this.timeSpent = times.join(' ');
      } else {
        this.timeSpent = '';
      }
    },
  },
});
