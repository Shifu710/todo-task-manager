<script setup lang="ts">
import { computed, ref } from 'vue'
import { Plus } from '@element-plus/icons-vue'

import BoardColumn from '@/components/BoardColumn.vue'
import TaskFormDialog from '@/components/TaskFormDialog.vue'
import { useTaskStore } from '@/stores/taskStore'
import type { Task } from '@/types/task'

const taskStore = useTaskStore()
const isDialogOpen = ref(false)
const editingTask = ref<Task | null>(null)

const boards = computed(() =>
  taskStore.categories.map((category) => {
    const tasks = taskStore.tasks.filter((task) => task.category === category)
    const completed = tasks.filter((task) => task.completed).length

    return {
      category,
      tasks,
      total: tasks.length,
      completed,
      progress: tasks.length === 0 ? 0 : Math.round((completed / tasks.length) * 100),
    }
  }),
)

const openCreateDialog = () => {
  editingTask.value = null
  isDialogOpen.value = true
}

const openEditDialog = (task: Task) => {
  editingTask.value = task
  isDialogOpen.value = true
}
</script>

<template>
  <div class="space-y-6">
    <section class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p class="text-sm font-medium uppercase text-emerald-600 dark:text-emerald-400">Boards</p>
        <h1 class="mt-1 text-2xl font-semibold tracking-normal text-slate-950 dark:text-white">Organize by context</h1>
        <p class="mt-2 max-w-2xl text-sm text-slate-500 dark:text-slate-400">
          Work, personal, and shopping tasks stay separated while sharing the same persisted task store.
        </p>
      </div>
      <el-button type="primary" :icon="Plus" @click="openCreateDialog">Add Task</el-button>
    </section>

    <section class="grid gap-4 lg:grid-cols-3">
      <BoardColumn
        v-for="board in boards"
        :key="board.category"
        :category="board.category"
        :tasks="board.tasks"
        :total="board.total"
        :completed="board.completed"
        :progress="board.progress"
        @edit="openEditDialog"
        @reorder="taskStore.reorderTasksInCategory(board.category, $event)"
      />
    </section>

    <TaskFormDialog v-model="isDialogOpen" :task="editingTask" @saved="editingTask = null" @update:model-value="!$event && (editingTask = null)" />
  </div>
</template>
