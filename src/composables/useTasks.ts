import { storeToRefs } from 'pinia'

import { useTaskStore } from '@/stores/taskStore'
import type { Task, TaskPriority } from '@/types/task'

export const useTasks = () => {
  const taskStore = useTaskStore()
  const taskRefs = storeToRefs(taskStore)

  const priorityTagType = (priority: TaskPriority) => {
    const map: Record<TaskPriority, 'danger' | 'warning' | 'success'> = {
      High: 'danger',
      Medium: 'warning',
      Low: 'success',
    } as const

    return map[priority]
  }

  const statusTagType = (task: Task) => {
    if (task.completed) return 'success'
    if (taskStore.isOverdue(task)) return 'danger'
    return 'info'
  }

  const statusLabel = (task: Task) => {
    if (task.completed) return 'Completed'
    if (taskStore.isOverdue(task)) return 'Overdue'
    return 'Active'
  }

  const formatDisplayDate = (value: string) =>
    new Intl.DateTimeFormat('en', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(`${value}T00:00:00`))

  return {
    ...taskRefs,
    taskStore,
    priorityTagType,
    statusTagType,
    statusLabel,
    formatDisplayDate,
    isOverdue: taskStore.isOverdue,
  }
}
