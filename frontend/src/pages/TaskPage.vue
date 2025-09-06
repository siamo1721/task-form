<script setup lang="ts">
import TaskForm from '@/components/forms/TaskForm.vue';
import TableTask from '@/components/tables /table_task/TableTask.vue';
import { TaskStore } from '@/stores/TaskStore.ts';
import MyButton from '@/components/UI/button/MyButton.vue';
import JsSettings from '@/components/JsSettings.vue';
import { ProjectStore } from '@/stores/ProjectStore.ts';
import { onMounted } from 'vue';

const taskStore = TaskStore();
const projectStore = ProjectStore();
onMounted(() => {
  projectStore.loadProjects();
  taskStore.loadTask();
});
</script>

<template>
  <div class="container">
    <div class="task__page">
      <div class="task__header">
        <MyButton @click="taskStore.isShowForm">
          {{ taskStore.showForm ? 'Скрыть форму' : 'Добавить задачу' }}
        </MyButton>
        <MyButton @click="taskStore.isShowFiltersCode">
          {{ taskStore.showFiltersCode ? 'Скрыть' : 'Фильтрация по js' }}
        </MyButton>
      </div>

      <div class="form-and-filters">
        <transition name="fade">
          <div
            class="task__form"
            :class="{ 'task__form--visible': taskStore.showForm }"
            v-show="true"
          >
            <TaskForm v-if="taskStore.showForm" />
          </div>
        </transition>
        <transition name="fade">
          <div class="task__filters" v-if="taskStore.showFiltersCode">
            <JsSettings />
          </div>
        </transition>
      </div>

      <div class="task__table">
        <TableTask />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.task__page {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-top: 20px;
}

.task__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.form-and-filters {
  display: flex;
}

.task__form {
  width: 30%;
  flex-shrink: 0;
}

.task__filters {
  width: 70%;
  flex-shrink: 0;
  display: flex;
  justify-content: flex-end;
}

.task__table {
  margin-top: 10px;
  width: 100%;
}
</style>
