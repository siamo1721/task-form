<script setup lang="ts">
import { useRoute } from 'vue-router';

const route = useRoute();
</script>

<template>
  <header class="app-header">
    <div class="container">
      <nav class="nav">
        <RouterLink to="/task" class="nav-link" :class="{ active: route.path === '/task' }">
          Задачи
        </RouterLink>
        <RouterLink to="/projects" class="nav-link" :class="{ active: route.path === '/projects' }">
          Проекты
        </RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped lang="scss">
.app-header {
  background-color: #fff;
  border-bottom: 1px solid #e5e7eb;
  padding: 15px 0;
}

.nav {
  display: flex;
  gap: 24px;
}

.nav-link {
  text-decoration: none;
  font-weight: 500;
  font-size: 16px;
  color: #666;
  position: relative;
  padding-bottom: 4px;
  transition: color 0.2s ease;
}

.nav-link:hover {
  color: #111;
}

.nav-link.active {
  color: #111;
}

.nav-link.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background-color: #111;
  border-radius: 1px;
}
</style>
