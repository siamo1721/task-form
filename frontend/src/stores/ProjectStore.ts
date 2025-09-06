import { defineStore } from 'pinia';
import type { ProjectType } from '@/types/ProjectType.ts';
import apiProject from '@/api/ApiProject.ts';
import { validateProject } from '@/utils/validators/ptojectValidator.ts';

type ProjectStoreState = {
  projects: ProjectType[];
  projectName: string;
  searchProject: string;
  searchProjectBySelect: string;
  showForm: boolean;
};
export const ProjectStore = defineStore('ProjectStore', {
  state: (): ProjectStoreState => ({
    projects: [],
    projectName: '',
    searchProject: '',
    showForm: false,
    searchProjectBySelect: '',
  }),
  actions: {
    async loadProjects() {
      try {
        const response = await apiProject.getAllProjects();
        this.projects = response.data;
      } catch {
        console.error('Ошибка при загрузки проектов');
      }
    },
    async addProject(name: string) {
      if (validateProject(this.projectName)) {
        try {
          const response = await apiProject.createProject(name);
          this.projects.push(response.data);
        } catch {
          console.error('Ошибка при добавлении проекта');
        } finally {
          this.projectName = '';
        }
      }
    },
    isShowForm() {
      this.showForm = !this.showForm;
    },
  },
  getters: {
    filterSearchProject(state: ProjectStoreState): ProjectType[] {
      return state.projects.filter((project) =>
        project.name.toLowerCase().includes(state.searchProject.toLowerCase().trim()),
      );
    },
    filterSearchProjectBySelection(state: ProjectStoreState): ProjectType[] {
      return state.projects.filter((project) =>
        project.name.toLowerCase().includes(state.searchProjectBySelect.toLowerCase().trim()),
      );
    },
  },
});
