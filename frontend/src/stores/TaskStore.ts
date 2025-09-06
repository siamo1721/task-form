import { defineStore } from 'pinia';
import { type TaskType } from '@/types/TaskType.ts';
import apiTask from '@/api/ApiTask.ts';
import { parseDateTime } from '@/utils/parsers/parsersDateTime.ts';

type TaskStoreState = {
  tasks: TaskType[];
  showForm: boolean;
  searchProject: string;
  isShowSearch: boolean;
  isShowSelect: boolean;
  showFiltersCode: boolean;
  showFilters: boolean;
  selectedStatus: 'По статусу' | 'Списано' | 'Не списано' | 'Игнорировать';
  selectedFilterDate: 'По дате' | 'Дата (Старые первые)' | 'Дата (Новые первые)';
  tasksOnOnePage: number;
  currentPage: number;
};

export const TaskStore = defineStore('TaskStore', {
  state: (): TaskStoreState => ({
    tasks: [],
    showForm: false,
    searchProject: '',
    isShowSearch: false,
    isShowSelect: false,
    selectedStatus: 'По статусу',
    selectedFilterDate: 'По дате',
    showFilters: false,
    tasksOnOnePage: 5,
    currentPage: 1,
    showFiltersCode: false,
  }),
  actions: {
    async loadTask() {
      try {
        const response = await apiTask.getAllTasks();
        this.tasks = response.data;
      } catch (error) {
        console.error(error);
      }
    },
    resetFilters() {
      this.searchProject = '';
      this.selectedFilterDate = 'По дате';
      this.selectedStatus = 'По статусу';
    },
    isShowForm() {
      this.showForm = !this.showForm;
    },
    isShowFilters() {
      this.showFilters = !this.showFilters;
    },
    isShowFiltersCode() {
      this.showFiltersCode = !this.showFiltersCode;
    },
    totalPages() {
      return Math.ceil(this.filterTasksTable.length / this.tasksOnOnePage);
    },

    async updateStatus(tasks: TaskType[]) {
      for (const task of tasks) {
        await apiTask.updateStatus(task.id, task.status);
      }
    },
  },
  getters: {
    filterTasksTable(state: TaskStoreState): TaskType[] {
      state.currentPage = 1;
      let filtered = state.tasks.filter((task) => {
        const matchedProjectName = task.project.name
          .toLowerCase()
          .includes(state.searchProject.toLowerCase().trim());
        const filterTaskOnStatus =
          state.selectedStatus === 'По статусу' || task.status === state.selectedStatus;
        return matchedProjectName && filterTaskOnStatus;
      });
      if (state.selectedFilterDate === 'Дата (Старые первые)') {
        filtered = filtered.slice().sort((a, b) => {
          const dateA = parseDateTime(a.startDate)?.getTime() ?? 0;
          const dateB = parseDateTime(b.startDate)?.getTime() ?? 0;
          return dateA - dateB;
        });
      } else if (state.selectedFilterDate === 'Дата (Новые первые)') {
        filtered = filtered.slice().sort((a, b) => {
          const dateA = parseDateTime(a.startDate)?.getTime() ?? 0;
          const dateB = parseDateTime(b.startDate)?.getTime() ?? 0;
          return dateB - dateA;
        });
      }
      return filtered;
    },
    paginateTasks(state: TaskStoreState): TaskType[] {
      const start = (state.currentPage - 1) * state.tasksOnOnePage;
      const end = start + state.tasksOnOnePage;
      return this.filterTasksTable.slice(start, end);
    },
  },
});
