<script setup lang="ts">
import MyInput from '@/components/UI/inputs/MyInput.vue';
import MyInputDate from '@/components/UI/inputs/MyInputDate.vue';
import MyTextArea from '@/components/UI/textarea/MyTextArea.vue';
import InfoWindow from '@/components/window/InfoWindow.vue';
import {ref, watch} from 'vue';
import MyProjectSelect from '@/components/UI/select/MyProjectSelect.vue';
import { ProjectStore } from '@/stores/ProjectStore.ts';
import MyButton from '@/components/UI/button/MyButton.vue';
import { TaskFormStore } from '@/stores/TaskFormStore.ts';
import {
  checkRangeDate,
  validTimeSpent,
  validEndTask,
  validStartTask,
} from '@/utils/validators/taskFormValidator.ts';
import { TaskFormValidationStore } from '@/stores/TaskFormValidationStore.ts';

const taskFormValidationStore = TaskFormValidationStore();
const taskFormStore = TaskFormStore();
const projectStore = ProjectStore();
const isSuccess = ref<boolean>(false);

function setSelectedProject() {
  taskFormValidationStore.emptyProject = taskFormStore.selectedProject === null;
}

function setTextAreaText() {
  taskFormValidationStore.emptyTextAreaText = taskFormStore.description.trim() === '';
}

function setLinkTask() {
  taskFormValidationStore.emptyLinkTask = taskFormStore.taskLink.trim() === '';
}

watch(
  () => taskFormStore.startDate,
  () => {
    const err = validStartTask(taskFormStore.startDate);
    taskFormValidationStore.startTaskError = !!err;
    taskFormValidationStore.errorVisible = !!err;
    taskFormValidationStore.errorMessage =
      'Некорректная дата начала задачи. Используйте формат ДД.ММ.ГГГГ ЧЧ:ММ.';
  },
);

watch(
  () => taskFormStore.endDate,
  () => {
    if (!taskFormStore.endDate) return;
    const err = validEndTask(taskFormStore.endDate);
    const rangeErr = checkRangeDate(taskFormStore.startDate, taskFormStore.endDate);
    taskFormValidationStore.endTaskError = !!err;
    taskFormValidationStore.rangeDateError = !!rangeErr;

    taskFormValidationStore.errorVisible = false;
    if (taskFormValidationStore.endTaskError) {
      taskFormValidationStore.errorVisible = !!err;
      taskFormValidationStore.errorMessage =
        'Некорректная дата окончания задачи. Используйте формат ДД.ММ.ГГГГ ЧЧ:ММ.';
    } else if (taskFormValidationStore.rangeDateError) {
      taskFormValidationStore.errorVisible = true;
      taskFormValidationStore.errorMessage =
        'Дата начала и окончания задачи не могут быть одинаковыми или начала больше конца.';
    }
  },
);
watch(
  () => [taskFormStore.endDate, taskFormStore.startDate],
  () => {
    taskFormStore.countTimeSpent();
  },
);
watch(
  () => taskFormStore.timeSpent,
  () => {
    if (!taskFormStore.timeSpent) return;
    const err = validTimeSpent(taskFormStore.timeSpent);
    taskFormValidationStore.errorTimeSpent = !!err;
    taskFormValidationStore.errorVisible = !!err;
    taskFormValidationStore.errorMessage =
      'Некорректный формат времени. Используйте формат: 1д 2ч 30м или 3ч 15м, или 30м.';

    taskFormStore.countEndTaskTimeByTimeSpent(taskFormStore.timeSpent);
  },
);
const submitTask = async () => {
  if (taskFormStore.selectedProject) {
    const response =  await taskFormStore.addTask({
        project: taskFormStore.selectedProject,
        description: taskFormStore.description,
        startDate: taskFormStore.startDate,
        endDate: taskFormStore.endDate,
        timeSpent: taskFormStore.timeSpent,
        status: taskFormStore.status,
        taskLink: taskFormStore.taskLink,
      });
    if (response?.status === 201) {
      taskFormValidationStore.errorVisible = true;
      isSuccess.value = true;
      taskFormValidationStore.errorMessage = 'Задача успешно добавлена';
      setTimeout(() => {
        taskFormValidationStore.errorVisible = false;
        isSuccess.value = false;
      }, 2000);
    }
  }
  else {
    isSuccess.value = false;
    taskFormValidationStore.emptyProject = true;
    taskFormValidationStore.errorVisible = true;
    taskFormValidationStore.errorMessage = 'Выберите проект для задачи.';
    setTimeout(() => {
      taskFormValidationStore.errorVisible = false;
    }, 2000);
  }
};
</script>

<template>
  <div class="form__container">
    <div class="form__add-task">
      <form class="form__task" @submit.prevent="submitTask">
        <MyProjectSelect
          :options="projectStore.projects"
          v-model="taskFormStore.selectedProject"
          :error="taskFormValidationStore.emptyProject"
          @update:model-value="setSelectedProject"
        />
        <MyTextArea
          v-model="taskFormStore.description"
          :error="taskFormValidationStore.emptyTextAreaText"
          @update:model-value="setTextAreaText"
        >
          Описание задачи (Обязательное поле)
        </MyTextArea>
        <MyInputDate
          fieldName="startDate"
          :error="taskFormValidationStore.startTaskError"
          v-model="taskFormStore.startDate"
        >
          Начальная дата (Обязательное поле)
        </MyInputDate>

        <MyInputDate
          fieldName="endDate"
          v-model="taskFormStore.endDate"
          :error="taskFormValidationStore.rangeDateError || taskFormValidationStore.endTaskError"
        >
          Конечная дата
        </MyInputDate>

        <MyInput
          fieldName="timeSpent"
          v-model="taskFormStore.timeSpent"
          :error="taskFormValidationStore.errorTimeSpent"
        >
          Потраченное время
        </MyInput>
        <MyInput
          fieldName="linkTask"
          v-model="taskFormStore.taskLink"
          :error="taskFormValidationStore.emptyLinkTask"
          @update:model-value="setLinkTask"
        >
          Ссылка на задачу (Обязательное поле)
        </MyInput>
        <MyButton>Добавить задачу</MyButton>
      </form>
      <InfoWindow
        :message="taskFormValidationStore.errorMessage"
        :visible="taskFormValidationStore.errorVisible"
        :is-success="isSuccess"
      />
    </div>
  </div>
</template>

<style scoped>
.form__container {
  .form__add-task {
    .form__task {
      display: flex;
      flex-direction: column;
      max-width: 500px;
      gap: 10px;
      width: 100%;
    }
  }
}
</style>
