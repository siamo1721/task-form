<script setup lang="ts"></script>

<template>
  <button class="add__task-btn"><slot></slot></button>
</template>

<style scoped lang="scss">
.add__task-btn {
  background-color: #111;
  color: white;
  padding: 10px 18px;
  border: none;
  border-radius: 8px;
  font-weight: 500;

  &:hover {
    cursor: pointer;
    background-color: #333;
  }
}
</style>
