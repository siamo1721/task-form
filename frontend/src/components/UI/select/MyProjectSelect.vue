<script setup lang="ts">
import type { ProjectType } from '@/types/ProjectType.ts';
import { ref } from 'vue';
import SearchField from '@/components/filter/search/SearchField.vue';
import { ProjectStore } from '@/stores/ProjectStore.ts';

const projectStore = ProjectStore();
const model = defineModel<ProjectType | null>({ default: null });
const isOpen = ref<boolean>(false);
const props = defineProps<{
  error: boolean;
}>();

function selectValue(project: ProjectType) {
  model.value = project;
  isOpen.value = false;
  projectStore.searchProjectBySelect = '';
}
</script>

<template>
  <div class="select" :class="{ error: props.error }">
    <div class="selected" @click="isOpen = !isOpen">
      <span class="label"> {{ model?.name || 'Выберите проект' }} </span>
      <vue-feather v-if="isOpen" type="chevron-up"></vue-feather>
      <vue-feather v-else type="chevron-down"></vue-feather>
    </div>
    <div class="options" v-if="isOpen">
      <SearchField v-model="projectStore.searchProjectBySelect" :isSelectStyle="true" />
      <div v-if="projectStore.filterSearchProjectBySelection.length === 0">
        <p class="text__nothing">Ничего не найдено</p>
      </div>
      <div
        class="option"
        v-for="project in projectStore.filterSearchProjectBySelection"
        :key="project.id"
        @click.stop="selectValue(project)"
      >
        <span class="project__name"> {{ project.name }} </span>
        <span class="line"></span>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/form-styles/select-styles' as *;
</style>
