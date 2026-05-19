import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'dashboard',
      component: () => import('@/pages/DashboardPage.vue'),
    },
    {
      path: '/boards',
      name: 'boards',
      component: () => import('@/pages/BoardsPage.vue'),
    },
    {
      path: '/tasks',
      name: 'tasks',
      component: () => import('@/pages/AllTasksPage.vue'),
    },
  ],
})

export default router
