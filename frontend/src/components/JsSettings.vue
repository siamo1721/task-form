<script setup lang="ts">
import MyTextArea from '@/components/UI/textarea/MyTextArea.vue';
import { ref } from 'vue';
import { TaskStore } from '@/stores/TaskStore.ts';
import { type TaskType, VALID_STATUSES } from '@/types/TaskType.ts';
import MyButton from '@/components/UI/button/MyButton.vue';
import { TaskFormValidationStore } from '@/stores/TaskFormValidationStore.ts';
import InfoWindow from '@/components/window/InfoWindow.vue';

const taskStore = TaskStore();
const taskFormValidationStore = TaskFormValidationStore();
const jsCode = ref<string>('');
const infoWindow = ref<boolean>(false);
const changedTask: TaskType[] = [];

function applyJsCode(task: TaskType) {
  let code = jsCode.value.trim();
  const originalStatus = task.status;

  if (!code) {
    taskFormValidationStore.jsCodeError = true;
    taskFormValidationStore.errorVisible = true;
    taskFormValidationStore.errorMessage = 'Поле для ввода кода не должно быть пустым';
    setTimeout(() => (taskFormValidationStore.errorVisible = false), 2000);
    return false;
  }
  const taskCopy = JSON.parse(JSON.stringify(task));
  Object.entries(taskCopy).forEach(([key, value]) => {
    if (typeof value === 'object' && value !== null) {
      Object.entries(value).forEach(([key1, value1]) => {
        code = code.replace(`#${key}.${key1}#`, JSON.stringify(value1));
      });
    } else {
      code = code.replace(`#${key}#`, JSON.stringify(value));
    }
  });

  try {
    new Function('task', code)(taskCopy);

    if (originalStatus === taskCopy.status) {
      infoWindow.value = false;
      taskFormValidationStore.jsCodeError = true;
      taskFormValidationStore.errorVisible = true;
      taskFormValidationStore.errorMessage = 'Статус задачи не изменился после выполнения кода';
      setTimeout(() => (taskFormValidationStore.errorVisible = false), 2000);
      return false;
    }

    if (!VALID_STATUSES.includes(taskCopy.status)) {
      infoWindow.value = false;
      taskFormValidationStore.errorVisible = true;
      taskFormValidationStore.errorMessage = `Некорректный статус задачи: ${task.status}. Допустимые значения: ${VALID_STATUSES.join(', ')}`;
      taskFormValidationStore.jsCodeError = true;
      setTimeout(() => (taskFormValidationStore.errorVisible = false), 2000);
      return false;
    }
    taskFormValidationStore.jsCodeError = false;
    Object.assign( task, taskCopy);
    changedTask.push(task);
  } catch (e) {
    console.error(e);
    taskFormValidationStore.errorVisible = true;
    taskFormValidationStore.errorMessage = `Ошибка выполнения кода: ${e}`;
    taskFormValidationStore.jsCodeError = true;
    infoWindow.value = false;
    setTimeout(() => (taskFormValidationStore.errorVisible = false), 2000);
  }
}

function applyAll() {
  changedTask.length = 0;
  taskStore.filterTasksTable.forEach(applyJsCode);

  if (changedTask.length > 0) {
    taskStore.updateStatus(changedTask);
    taskFormValidationStore.errorVisible = true;
    taskFormValidationStore.errorMessage = `Статусы задач успешно обновлены. Кол-во ${changedTask.length}`;
    taskFormValidationStore.jsCodeError = false;
    infoWindow.value = true;
    setTimeout(() => (taskFormValidationStore.errorVisible = false), 2000);
  }
}
</script>

<template>
  <div class="text__area-for-code">
    <MyTextArea v-model="jsCode" :error="taskFormValidationStore.jsCodeError"
      >Поле для ввода кода
    </MyTextArea>
    <MyButton @click="applyAll">Применить код</MyButton>
  </div>
  <InfoWindow
    :visible="taskFormValidationStore.errorVisible"
    :message="taskFormValidationStore.errorMessage"
    :is-success="infoWindow"
  />
</template>

<style scoped>
.text__area-for-code {
  width: 300px;
  display: flex;
  flex-direction: column;
}
</style>
