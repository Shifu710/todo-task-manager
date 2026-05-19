<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
import { Calendar, Check, Delete, Edit, Rank } from '@element-plus/icons-vue'

import { useTasks } from '@/composables/useTasks'
import { useTaskStore } from '@/stores/taskStore'
import type { Task } from '@/types/task'

const props = defineProps<{
  task: Task
  draggable?: boolean
}>()

const emit = defineEmits<{
  edit: [task: Task]
}>()

const taskStore = useTaskStore()
const { priorityTagType, statusLabel, statusTagType, formatDisplayDate, isOverdue } = useTasks()

const confirmDelete = async () => {
  try {
    await ElMessageBox.confirm(`Delete "${props.task.title}"?`, 'Delete task', {
      confirmButtonText: 'Delete',
      cancelButtonText: 'Cancel',
      type: 'warning',
    })
    taskStore.deleteTask(props.task.id)
    ElMessage.success('Task deleted')
  } catch {
    // User cancelled the confirmation dialog.
  }
}
</script>

<template>
  <article
    class="task-card-item rounded-lg border bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft dark:bg-slate-900"
    :class="[
      isOverdue(task) ? 'border-rose-300 bg-rose-50/70 dark:border-rose-900 dark:bg-rose-950/30' : 'border-slate-200 dark:border-slate-800',
      task.completed ? 'opacity-75' : '',
    ]"
    @click="emit('edit', task)"
  >
    <div class="flex items-start gap-3">
      <button
        v-if="draggable"
        class="drag-handle mt-1 cursor-grab rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 active:cursor-grabbing dark:hover:bg-slate-800 dark:hover:text-slate-200"
        aria-label="Drag task"
        @click.stop
      >
        <el-icon>
          <Rank />
        </el-icon>
      </button>

      <div class="min-w-0 flex-1">
        <div class="flex flex-wrap items-center gap-2">
          <h3
            class="min-w-0 text-sm font-semibold text-slate-950 dark:text-white"
            :class="{ 'text-slate-400 line-through dark:text-slate-500': task.completed }"
          >
            {{ task.title }}
          </h3>
          <el-tag size="small" :type="priorityTagType(task.priority)" effect="light">{{ task.priority }}</el-tag>
          <el-tag size="small" :type="statusTagType(task)" effect="plain">{{ statusLabel(task) }}</el-tag>
        </div>
        <p class="mt-2 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">
          {{ task.description }}
        </p>
        <div class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
          <span class="inline-flex items-center gap-1" :class="{ 'font-semibold text-rose-600 dark:text-rose-300': isOverdue(task) }">
            <el-icon>
              <Calendar />
            </el-icon>
            {{ formatDisplayDate(task.dueDate) }}
          </span>
          <span>{{ task.category }}</span>
        </div>
      </div>

      <div class="flex shrink-0 items-center gap-1">
        <el-tooltip :content="task.completed ? 'Mark active' : 'Mark complete'">
          <el-button circle size="small" :type="task.completed ? 'success' : 'default'" @click.stop="taskStore.toggleTask(task.id)">
            <el-icon>
              <Check />
            </el-icon>
          </el-button>
        </el-tooltip>
        <el-tooltip content="Edit task">
          <el-button circle size="small" @click.stop="emit('edit', task)">
            <el-icon>
              <Edit />
            </el-icon>
          </el-button>
        </el-tooltip>
        <el-tooltip content="Delete task">
          <el-button circle size="small" type="danger" plain @click.stop="confirmDelete">
            <el-icon>
              <Delete />
            </el-icon>
          </el-button>
        </el-tooltip>
      </div>
    </div>
  </article>
</template>
