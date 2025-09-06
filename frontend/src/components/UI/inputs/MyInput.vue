<script setup lang="ts">
import { ref } from 'vue';

const isFocused = ref<boolean>(false);
const model = defineModel<string>();
const props = defineProps<{
  fieldName: string;
  error?: boolean;
}>();
function getPlaceholder(fieldName: string): string {
  switch (fieldName) {
    case 'timeSpent':
      return 'например, 3ч 15м';
    case 'linkTask':
      return 'https://example.com/task';
    case 'projectName':
      return 'Название проекта';
    default:
      return '';
  }
}
</script>

<template>
  <div class="form__field">
    <input
      type="search"
      :placeholder="isFocused ? getPlaceholder(fieldName) : ''"
      v-model="model"
      @focus="isFocused = true"
      @blur="isFocused = false"
      :class="{ error: props.error }"
    />
    <label :class="{ active: isFocused || model?.trim() !== '' }">
      <slot></slot>
    </label>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/form-styles/input-styles' as *;
@use '@/assets/form-styles/label-styles' as *;
</style>
