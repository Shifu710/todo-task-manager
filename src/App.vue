<script setup lang="ts">
import { ref } from 'vue'

import AppNavbar from '@/components/AppNavbar.vue'
import TaskFormDialog from '@/components/TaskFormDialog.vue'

const isTaskDialogOpen = ref(false)
</script>

<template>
  <div class="min-h-screen bg-slate-50 text-slate-950 transition-colors dark:bg-slate-950 dark:text-slate-100">
    <AppNavbar @add-task="isTaskDialogOpen = true" />
    <main class="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <RouterView />
    </main>
    <TaskFormDialog v-model="isTaskDialogOpen" />
  </div>
</template>
