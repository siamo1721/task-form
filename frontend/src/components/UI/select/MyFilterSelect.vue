<script setup lang="ts">
import { ref } from 'vue';
import { type DateOption, type StatusOption } from '@/types/select-type-filter/FilterSelect.ts';

const isOpen = ref<boolean>(false);
const model = defineModel<string>();
const props = defineProps<{
  options: StatusOption[] | DateOption[];
}>();

function selectValue(option: string) {
  model.value = option;
  isOpen.value = false;
}
</script>

<template>
  <div class="select">
    <div class="selected" @click="isOpen = !isOpen">
      <span class="label"> {{ model }} </span>
      <vue-feather v-if="isOpen" type="chevron-up"></vue-feather>
      <vue-feather v-else type="chevron-down"></vue-feather>
    </div>
    <div class="options" v-if="isOpen">
      <div
        class="option"
        v-for="option in props.options"
        :key="option"
        @click.stop="selectValue(option)"
      >
        <span class="project__name">{{ option }}</span>
        <span class="line"></span>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/form-styles/select-styles' as *;
</style>
