<script setup lang="ts">
import TableItem from '@/components/tables /table_project/TableItem.vue';
import { ProjectStore } from '@/stores/ProjectStore.ts';

const projectStore = ProjectStore();
</script>

<template>
  <div v-if="projectStore.projects.length === 0">
    <h1>Нет проектов</h1>
  </div>
  <div v-else-if="projectStore.filterSearchProject.length === 0">
    <h1>Ничего не найдено</h1>
  </div>
  <table class="task__table" v-else>
    <thead>
      <tr>
        <th>Название проекта</th>
      </tr>
    </thead>
    <tbody>
      <TableItem
        v-for="project in projectStore.filterSearchProject"
        :key="project.id"
        :project="project"
      />
    </tbody>
  </table>
</template>

<style scoped lang="scss">
@use '@/assets/table-styles/table-styles';
</style>
