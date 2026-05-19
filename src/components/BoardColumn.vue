<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import { useSortable } from '@vueuse/integrations/useSortable'

import EmptyState from '@/components/EmptyState.vue'
import TaskCard from '@/components/TaskCard.vue'
import type { Task, TaskCategory } from '@/types/task'

const props = defineProps<{
  category: TaskCategory
  tasks: Task[]
  total: number
  completed: number
  progress: number
}>()

const emit = defineEmits<{
  edit: [task: Task]
  reorder: [orderedIds: string[]]
}>()

const listEl = ref<HTMLElement | null>(null)
const localTasks = ref<Task[]>([])

watch(
  () => props.tasks,
  (tasks) => {
    localTasks.value = [...tasks]
  },
  { immediate: true },
)

useSortable(listEl, localTasks, {
  animation: 180,
  draggable: '.task-card-item',
  handle: '.drag-handle',
  onUpdate: () => {
    nextTick(() => emit('reorder', localTasks.value.map((task) => task.id)))
  },
})
</script>

<template>
  <section class="min-w-0 rounded-lg border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900">
    <header class="mb-4">
      <div class="flex items-start justify-between gap-4">
        <div>
          <h2 class="text-base font-semibold text-slate-950 dark:text-white">{{ category }}</h2>
          <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">{{ total }} tasks | {{ completed }} completed</p>
        </div>
        <el-tag effect="plain">{{ progress }}%</el-tag>
      </div>
      <el-progress class="mt-4" :percentage="progress" :stroke-width="8" :show-text="false" />
    </header>

    <TransitionGroup v-if="localTasks.length" ref="listEl" tag="div" name="task-list" class="space-y-3">
      <TaskCard v-for="task in localTasks" :key="task.id" :task="task" draggable @edit="emit('edit', $event)" />
    </TransitionGroup>

    <EmptyState
      v-else
      title="No tasks here"
      description="Create a task in this category and it will show up on this board."
    />
  </section>
</template>
