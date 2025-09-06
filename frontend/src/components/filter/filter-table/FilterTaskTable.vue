<script setup lang="ts">
import MyButton from '@/components/UI/button/MyButton.vue';
import SearchField from '@/components/filter/search/SearchField.vue';
import { TaskStore } from '@/stores/TaskStore.ts';
import { DateOptions, StatusOptions } from '@/types/select-type-filter/FilterSelect.ts';
import MyFilterSelect from '@/components/UI/select/MyFilterSelect.vue';
import { watch } from 'vue';

const taskStore = TaskStore();

watch(
  () => taskStore.searchProject,
  () => {
    taskStore.currentPage = 1;
  },
);
</script>

<template>
  <div class="task__filters" v-show="taskStore.showFilters">
    <div class="filter__fields">
      <div class="filter__search">
        <SearchField :is-select-style="false" v-model="taskStore.searchProject" />
      </div>
      <MyFilterSelect v-model="taskStore.selectedStatus" :options="StatusOptions" />
      <MyFilterSelect v-model="taskStore.selectedFilterDate" :options="DateOptions" />
      <MyButton @click="taskStore.resetFilters">Сбросить фильтры</MyButton>
    </div>
  </div>
</template>

<style scoped lang="scss">
.task__filters {
  display: flex;
  flex: 1;

  .filter__fields {
    display: flex;
    flex-direction: column;
    gap: 12px;
    border-radius: 12px;
    align-items: center;

    > * {
      max-width: 200px;
    }

    button {
      margin-left: auto;
    }
  }
}
</style>
