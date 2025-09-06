<script setup lang="ts">
import ProjectsForm from '@/components/forms/ProjectsForm.vue';
import TableProject from '@/components/tables /table_project/TableProject.vue';
import SearchField from '@/components/filter/search/SearchField.vue';
import MyButton from '@/components/UI/button/MyButton.vue';
import { ProjectStore } from '@/stores/ProjectStore.ts';

const projectStore = ProjectStore();
</script>

<template>
  <div class="container">
    <div class="header">
      <div class="header__inner">
        <div class="header__form-btn">
          <MyButton @click="projectStore.isShowForm()">
            {{ projectStore.showForm ? 'Скрыть форму' : 'Добавить проект' }}
          </MyButton>
        </div>
        <div v-show="projectStore.showForm">
          <ProjectsForm />
        </div>
      </div>
      <SearchField v-model="projectStore.searchProject" :isSelectStyle="false" />
    </div>
    <TableProject />
  </div>
</template>

<style scoped lang="scss">
.header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  margin-top: 20px;

  &__inner {
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 80%;
  }

  &__form-btn {
    margin-bottom: 10px;
  }
}
</style>
