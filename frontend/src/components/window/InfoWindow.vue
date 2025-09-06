<script setup lang="ts">
const props = defineProps<{
  visible: boolean;
  message: string;
  isSuccess: boolean;
}>();
</script>

<template>
  <div v-if="visible" :class="props.isSuccess ? 'success__window' : 'error__window'">
    <div>
      <h2>{{ props.message }}</h2>
    </div>
  </div>
</template>

<style scoped lang="scss">
.error__window {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  background-color: red;
  color: #000;
  padding: 14px 24px;
  border-radius: 8px;
  font-size: 16px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}
.success__window {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  background-color: green;
  color: #000;
  padding: 14px 24px;
  border-radius: 8px;
  font-size: 16px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}
</style>
