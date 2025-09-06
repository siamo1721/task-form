<script setup lang="ts">
import { TaskStore } from '@/stores/TaskStore.ts';
import { computed, watch } from 'vue';

const taskStore = TaskStore();
watch(
  () => taskStore.currentPage,
  () => {
    if (taskStore.paginateTasks.length === 0) {
      taskStore.currentPage = 1;
    }
  },
);
const toggleArrowLeft = computed(() => taskStore.currentPage === 1);
const toggleArrowRight = computed(() => taskStore.currentPage === taskStore.totalPages());
</script>

<template>
  <div class="count__page">
    <vue-feather
      class="icon"
      size="16"
      type="arrow-left"
      :stroke="toggleArrowLeft ? 'gray' : 'black'"
      @click="taskStore.currentPage--"
    ></vue-feather>
    <div class="current_page">
      {{ taskStore.currentPage }}
    </div>
    <vue-feather
      class="icon"
      size="16"
      :stroke="toggleArrowRight ? 'gray' : 'black'"
      type="arrow-right"
      @click="taskStore.currentPage++"
    ></vue-feather>
  </div>
</template>

<style scoped lang="scss">
.count__page {
  margin-top: 5px;
  display: flex;
  align-items: center;
  justify-content: flex-end;

  .current_page {
    padding: 0 15px;
  }

  .icon {
    cursor: pointer;
  }
}
</style>
