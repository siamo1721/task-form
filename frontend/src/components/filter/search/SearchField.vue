<script setup lang="ts">
const model = defineModel<string>({ default: '' });
const props = defineProps<{
  isSelectStyle: boolean;
}>();
</script>

<template>
  <div class="search__input">
    <vue-feather class="input__icon" type="search" />
    <input
      v-model="model"
      placeholder="Найти проект..."
      type="search"
      :class="{ selects: props.isSelectStyle }"
    />
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/form-styles/input-styles' as *;

.search__input {
  position: relative;
}

.input__icon {
  position: absolute;
  top: 50%;
  left: 12px;
  transform: translateY(-50%);
  color: #aaa;
  pointer-events: none;
  width: 18px;
  height: 18px;
}

input {
  width: 100%;
  padding: 12px 12px 12px 36px;
  font-size: 16px;
  border: 1px solid #ccc;
  border-radius: 4px;

  &:focus {
    outline: none;
    border-color: #286dff;
  }

  &.selects {
    border: none;
    border-radius: 0;
    border-bottom: 1px solid #ccc;
    &:focus {
      border-color: #286dff;
      outline: none;
    }
  }
}
</style>
