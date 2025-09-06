import { defineStore } from 'pinia';
import { TaskFormStore } from '@/stores/TaskFormStore.ts';
import {
  checkRangeDate,
  validTimeSpent,
  validEndTask,
  validStartTask,
} from '@/utils/validators/taskFormValidator.ts';

type ValidateTaskInputState = {
  errorVisible: boolean;
  errorMessage: string;
  startTaskError: boolean;
  endTaskError: boolean;
  rangeDateError: boolean;
  errorTimeSpent: boolean;
  emptyProject: boolean;
  emptyLinkTask: boolean;
  emptyTextAreaText: boolean;
  jsCodeError: boolean;
};

export const TaskFormValidationStore = defineStore('TaskFormValidationStore', {
  state: (): ValidateTaskInputState => ({
    startTaskError: false,
    endTaskError: false,
    errorTimeSpent: false,
    rangeDateError: false,
    errorVisible: false,
    errorMessage: '',
    emptyLinkTask: false,
    emptyProject: false,
    emptyTextAreaText: false,
    jsCodeError: false,
  }),
  actions: {
    isFormValid(): boolean {
      const taskFormStore = TaskFormStore();
      const startError = validStartTask(taskFormStore.startDate);
      this.startTaskError = !!startError;

      const endError = validEndTask(taskFormStore.endDate);
      this.endTaskError = !!endError;

      const rangeError = checkRangeDate(taskFormStore.startDate, taskFormStore.endDate);
      this.rangeDateError = !!rangeError;

      const timeError = validTimeSpent(taskFormStore.timeSpent);
      this.errorTimeSpent = !!timeError;

      return (
        this.isEmptyInputs() &&
        !this.startTaskError &&
        !this.endTaskError &&
        !this.rangeDateError &&
        !this.errorTimeSpent
      );
    },
    isEmptyInputs(): boolean {
      const taskFormStore = TaskFormStore();
      if (
        !taskFormStore.startDate ||
        !taskFormStore.endDate ||
        !taskFormStore.description ||
        !taskFormStore.taskLink ||
        !taskFormStore.timeSpent
      ) {
        this.errorVisible = true;
        this.errorMessage = 'Введите все обязательные поля';
        setTimeout(() => {
          this.errorVisible = false;
        }, 2000);
        return false;
      }
      return true;
    },

    validateEmptyFields(): boolean {
      const taskFormStore = TaskFormStore();
      this.emptyProject = taskFormStore.selectedProject === null;
      this.emptyLinkTask = taskFormStore.taskLink.trim() === '';
      this.emptyTextAreaText = taskFormStore.description.trim() === '';

      if (this.emptyProject || this.emptyLinkTask || this.emptyTextAreaText) {
        this.errorVisible = true;
        this.errorMessage = 'Введите обязательные поля';
        setTimeout(() => {
          this.errorVisible = false;
        }, 2000);
        return false;
      }

      return true;
    },
    validateAll() {
      return !(!this.validateEmptyFields() || !this.isFormValid());
    },
  },
});
