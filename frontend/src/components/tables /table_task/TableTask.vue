<script setup lang="ts">
import TableItem from '@/components/tables /table_task/TableItem.vue';
import { TaskStore } from '@/stores/TaskStore.ts';
import FooterTable from '@/components/tables /table_task/footer/FooterTable.vue';
import FilterTaskTable from '@/components/filter/filter-table/FilterTaskTable.vue';
import MyButton from '@/components/UI/button/MyButton.vue';

const taskStore = TaskStore();
</script>

<template>
  <div class="btn__filter">
    <MyButton @click="taskStore.isShowFilters"
    >{{ taskStore.showFilters ? 'Скрыть' : 'Фильтры' }}
    </MyButton>
  </div>
  <transition name="fade">
    <div class="task__filters" v-if="taskStore.showFilters">
      <FilterTaskTable />
    </div>
  </transition>
  <div v-if="taskStore.tasks.length === 0 || taskStore.filterTasksTable.length === 0">
    <h1>Задач не найдено</h1>
  </div>
  <div v-else>
    <div class="filter__fields">
    </div>
    <table class="task__table">
      <thead>
        <tr>
          <th>Название проекта</th>
          <th>Описание задачи</th>
          <th>Ссылка на задачу</th>
          <th>Дата назначения</th>
          <th>Дата окончания</th>
          <th>Потраченное время</th>
          <th>Статус</th>
        </tr>
      </thead>
      <tbody>
        <TableItem v-for="task in taskStore.paginateTasks" :key="task.id" :task="task" />
      </tbody>
    </table>
    <FooterTable />
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/table-styles/table-styles';

.search {
  display: flex;
  align-items: center;
  justify-content: space-between;

  .icon__search {
    cursor: pointer;
    height: 18px;
    width: 18px;
    stroke: black;
    transition:
      transform 0.2s ease,
      stroke 0.2s ease;

    &:hover {
      transform: scale(1.2);
      stroke: #343a40;
    }
  }
}

.filter__fields {
  display: flex;
  justify-content: flex-end;
  flex-direction: column;
}
.task__filters {
  display: flex;
  justify-content: flex-end;
}

.btn__filter {
  display: flex;
  justify-content: flex-end;
  margin-left: auto;
  margin-bottom: 10px;
}
</style>
