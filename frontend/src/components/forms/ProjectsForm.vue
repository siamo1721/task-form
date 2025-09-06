<script setup lang="ts">
import MyButton from '@/components/UI/button/MyButton.vue';
import { ProjectStore } from '@/stores/ProjectStore.ts';
import InfoWindow from '@/components/window/InfoWindow.vue';
import MyInput from '@/components/UI/inputs/MyInput.vue';
import { ref } from 'vue';
import { TaskFormValidationStore } from '@/stores/TaskFormValidationStore.ts';
import { validateProject } from '@/utils/validators/ptojectValidator.ts';

const projectStore = ProjectStore();
const isSuccess = ref<boolean>(false);
const taskFormValidationStore = TaskFormValidationStore();
function submitForm(name: string) {
  if (validateProject(name)) {
      projectStore.addProject(name)
      taskFormValidationStore.errorVisible = true;
      isSuccess.value = true;
      taskFormValidationStore.errorMessage = 'Проект успешно добавлен';
      setTimeout(() => {
        taskFormValidationStore.errorVisible = false;
      }, 2000);

  }else{
    taskFormValidationStore.errorVisible = true;
    taskFormValidationStore.errorMessage = 'Пожалуйста введите название проекта';
    setTimeout(() => {
      taskFormValidationStore.errorVisible = false;
    }, 2000);
  }
}
</script>

<template>
  <div class="container">
    <form>
      <div class="form__field">
        <MyInput v-model="projectStore.projectName" fieldName="projectName">
          Название проекта
        </MyInput>
      </div>
      <MyButton @click.prevent="submitForm(projectStore.projectName)"
        >Добавить проект
      </MyButton>
    </form>
    <InfoWindow
      :message="taskFormValidationStore.errorMessage"
      :visible="taskFormValidationStore.errorVisible"
      :is-success="isSuccess"
    />
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/form-styles/input-styles' as *;
@use '@/assets/form-styles/label-styles' as *;

form {
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  max-width: 500px;
  gap: 15px;
}
</style>
