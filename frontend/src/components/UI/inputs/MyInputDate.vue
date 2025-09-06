<script setup lang="ts">
import { ref } from 'vue';

defineProps<{
  error?: boolean;
  fieldName: string;
}>();
function getPlaceholder(fieldName: string): string {
  switch (fieldName) {
    case 'startDate':
    case 'endDate':
      return 'ДД.ММ.ГГГГ ЧЧ:ММ';
    default:
      return '';
  }
}
const model = defineModel<string>();

const isFocused = ref(false);
</script>

<template>
  <div class="form__field">
    <input
      type="search"
      :placeholder="isFocused ? getPlaceholder(fieldName) : ''"
      :class="{ error: error }"
      v-model="model"
      @focus="isFocused = true"
      @blur="isFocused = false"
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
