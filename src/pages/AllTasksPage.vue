<script setup lang="ts">
import { computed, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Check, Delete, Edit, Plus, Search } from '@element-plus/icons-vue'

import TaskFormDialog from '@/components/TaskFormDialog.vue'
import { useTasks } from '@/composables/useTasks'
import { useTaskStore } from '@/stores/taskStore'
import type { Task, TaskFilter } from '@/types/task'

const taskStore = useTaskStore()
const { priorityTagType, statusLabel, statusTagType, formatDisplayDate, isOverdue } = useTasks()

const activeFilter = ref<TaskFilter>('All')
const searchQuery = ref('')
const isDialogOpen = ref(false)
const editingTask = ref<Task | null>(null)

const filters: TaskFilter[] = ['All', 'Active', 'Completed', 'Overdue']

const filteredTasks = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()

  return taskStore.tasks.filter((task) => {
    const matchesSearch = query.length === 0 || task.title.toLowerCase().includes(query)
    const matchesFilter =
      activeFilter.value === 'All' ||
      (activeFilter.value === 'Active' && !task.completed && !isOverdue(task)) ||
      (activeFilter.value === 'Completed' && task.completed) ||
      (activeFilter.value === 'Overdue' && isOverdue(task))

    return matchesSearch && matchesFilter
  })
})

const openCreateDialog = () => {
  editingTask.value = null
  isDialogOpen.value = true
}

const openEditDialog = (task: Task) => {
  editingTask.value = task
  isDialogOpen.value = true
}

const confirmDelete = async (task: Task) => {
  try {
    await ElMessageBox.confirm(`Delete "${task.title}"?`, 'Delete task', {
      confirmButtonText: 'Delete',
      cancelButtonText: 'Cancel',
      type: 'warning',
    })
    taskStore.deleteTask(task.id)
    ElMessage.success('Task deleted')
  } catch {
    // User cancelled the confirmation dialog.
  }
}

const tableRowClassName = ({ row }: { row: Task }) => {
  if (row.completed) return 'completed-row'
  if (isOverdue(row)) return 'overdue-row'
  return ''
}
</script>

<template>
  <div class="space-y-6">
    <section class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <p class="text-sm font-medium uppercase text-emerald-600 dark:text-emerald-400">All Tasks</p>
        <h1 class="mt-1 text-2xl font-semibold tracking-normal text-slate-950 dark:text-white">Search, filter, and maintain tasks</h1>
        <p class="mt-2 max-w-2xl text-sm text-slate-500 dark:text-slate-400">
          Manage every task from a sortable-friendly Element Plus table with quick status controls.
        </p>
      </div>
      <el-button type="primary" :icon="Plus" @click="openCreateDialog">Add Task</el-button>
    </section>

    <section class="rounded-lg border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900">
      <div class="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <el-radio-group v-model="activeFilter" size="large">
          <el-radio-button v-for="filter in filters" :key="filter" :label="filter" :value="filter" />
        </el-radio-group>

        <el-input
          v-model="searchQuery"
          class="w-full xl:max-w-sm"
          :prefix-icon="Search"
          clearable
          placeholder="Search tasks by title"
        />
      </div>
    </section>

    <section class="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-900">
      <div class="overflow-x-auto">
        <el-table :data="filteredTasks" :row-class-name="tableRowClassName" class="min-w-[900px]" empty-text="No tasks match your filters">
          <el-table-column label="Title" min-width="240">
            <template #default="{ row }">
              <div class="min-w-0">
                <button
                  class="max-w-full truncate text-left text-sm font-semibold text-slate-950 hover:text-emerald-600 dark:text-white dark:hover:text-emerald-400"
                  :class="{ 'text-slate-400 line-through dark:text-slate-500': row.completed }"
                  @click="openEditDialog(row)"
                >
                  {{ row.title }}
                </button>
                <p class="mt-1 line-clamp-1 text-xs text-slate-500 dark:text-slate-400">{{ row.description }}</p>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="Priority" width="120">
            <template #default="{ row }">
              <el-tag :type="priorityTagType(row.priority)" effect="light">{{ row.priority }}</el-tag>
            </template>
          </el-table-column>

          <el-table-column label="Due Date" width="150">
            <template #default="{ row }">
              <span :class="{ 'font-semibold text-rose-600 dark:text-rose-300': isOverdue(row) }">
                {{ formatDisplayDate(row.dueDate) }}
              </span>
            </template>
          </el-table-column>

          <el-table-column label="Category" width="130">
            <template #default="{ row }">
              <el-tag effect="plain">{{ row.category }}</el-tag>
            </template>
          </el-table-column>

          <el-table-column label="Status" width="130">
            <template #default="{ row }">
              <el-tag :type="statusTagType(row)" effect="plain">{{ statusLabel(row) }}</el-tag>
            </template>
          </el-table-column>

          <el-table-column label="Actions" fixed="right" width="170">
            <template #default="{ row }">
              <div class="flex items-center gap-1">
                <el-tooltip :content="row.completed ? 'Mark active' : 'Mark complete'">
                  <el-button circle size="small" :type="row.completed ? 'success' : 'default'" @click="taskStore.toggleTask(row.id)">
                    <el-icon>
                      <Check />
                    </el-icon>
                  </el-button>
                </el-tooltip>
                <el-tooltip content="Edit task">
                  <el-button circle size="small" @click="openEditDialog(row)">
                    <el-icon>
                      <Edit />
                    </el-icon>
                  </el-button>
                </el-tooltip>
                <el-tooltip content="Delete task">
                  <el-button circle size="small" type="danger" plain @click="confirmDelete(row)">
                    <el-icon>
                      <Delete />
                    </el-icon>
                  </el-button>
                </el-tooltip>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </section>

    <TaskFormDialog v-model="isDialogOpen" :task="editingTask" @saved="editingTask = null" @update:model-value="!$event && (editingTask = null)" />
  </div>
</template>
