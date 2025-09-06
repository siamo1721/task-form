import {createRouter, createWebHistory} from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/task',
      name: 'task',
      component: () => import('@/pages/TaskPage.vue'),
    },
    {
      path: '/projects',
      name: 'project',
      component: () => import('@/pages/ProjectPage.vue'),
    }
  ],
})

export default router
