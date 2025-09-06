<script setup lang="ts">
import type { ProjectType } from '@/types/ProjectType.ts';

const props = defineProps<{
  project: ProjectType;
}>();
</script>

<template>
  <tr class="task__row">
    <td>{{ props.project.name }}</td>
  </tr>
</template>

<style scoped lang="scss">
@use '@/assets/table-styles/table-styles';
</style>
