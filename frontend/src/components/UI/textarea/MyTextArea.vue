<script setup lang="ts">
import { ref } from 'vue';

const isFocused = ref<boolean>(false);
const model = defineModel<string>();
const props = defineProps<{
  error?: boolean;
}>();
</script>

<template>
  <div class="form__field">
    <textarea
      v-model="model"
      placeholder=""
      @blur="isFocused = false"
      @focus="isFocused = true"
      :class="{ non__active: !isFocused, error: props.error }"
    >
    </textarea>
    <label :class="{ active: isFocused || model?.trim() !== '' }">
      <slot></slot>
    </label>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/form-styles/textarea-styles' as *;
@use '@/assets/form-styles/label-styles' as *;
</style>
