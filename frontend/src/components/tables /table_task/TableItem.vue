<script setup lang="ts">
import type { TaskType } from '@/types/TaskType.ts';

const props = defineProps<{
  task: TaskType;
}>();
</script>

<template>
  <tr class="task__row">
    <td>{{ props.task.project.name }}</td>
    <td>{{ props.task.description }}</td>
    <td>
      <a :href="props.task.taskLink" target="_blank" class="link">
        {{ props.task.taskLink }}
      </a>
    </td>
    <td>{{ props.task.startDate }}</td>
    <td>{{ props.task.endDate }}</td>
    <td>{{ props.task.timeSpent }}</td>
    <td>
      {{ props.task.status }}
    </td>
  </tr>
</template>

<style scoped lang="scss">
@use '@/assets/table-styles/table-styles';
</style>
