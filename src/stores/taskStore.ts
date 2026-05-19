import { computed } from 'vue'
import { useLocalStorage } from '@vueuse/core'
import { defineStore } from 'pinia'

import type { Task, TaskCategory, TaskFormInput, TaskPriority } from '@/types/task'

const STORAGE_KEY = 'taskflow.tasks'

const categories: TaskCategory[] = ['Work', 'Personal', 'Shopping']
const priorities: TaskPriority[] = ['High', 'Medium', 'Low']

const formatDate = (date: Date) => date.toISOString().slice(0, 10)

const daysFromNow = (days: number) => {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return formatDate(date)
}

const createTask = (input: TaskFormInput): Task => {
  const now = new Date().toISOString()

  return {
    ...input,
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
  }
}

const createSampleTasks = (): Task[] => [
  createTask({
    title: 'Prepare portfolio case study outline',
    description: 'Draft the problem, process, and outcome sections for the task manager project.',
    dueDate: daysFromNow(2),
    priority: 'High',
    category: 'Work',
    completed: false,
  }),
  createTask({
    title: 'Review weekly sprint notes',
    description: 'Summarize blockers and move finished items into the archive.',
    dueDate: daysFromNow(-1),
    priority: 'Medium',
    category: 'Work',
    completed: false,
  }),
  createTask({
    title: 'Book annual health check',
    description: 'Find an available appointment next week and confirm it.',
    dueDate: daysFromNow(5),
    priority: 'Low',
    category: 'Personal',
    completed: false,
  }),
  createTask({
    title: 'Plan weekend meal prep',
    description: 'Pick three easy recipes and add ingredients to the shopping list.',
    dueDate: daysFromNow(1),
    priority: 'Medium',
    category: 'Personal',
    completed: true,
  }),
  createTask({
    title: 'Buy coffee beans',
    description: 'Restock the espresso blend before Monday.',
    dueDate: daysFromNow(3),
    priority: 'Low',
    category: 'Shopping',
    completed: false,
  }),
  createTask({
    title: 'Replace desk lamp bulb',
    description: 'Look for a warm white LED bulb.',
    dueDate: daysFromNow(-3),
    priority: 'High',
    category: 'Shopping',
    completed: false,
  }),
]

export const useTaskStore = defineStore('tasks', () => {
  const tasks = useLocalStorage<Task[]>(STORAGE_KEY, createSampleTasks())

  const today = () => formatDate(new Date())
  const isOverdue = (task: Task) => !task.completed && task.dueDate < today()

  const totalTasks = computed(() => tasks.value.length)
  const completedTasks = computed(() => tasks.value.filter((task) => task.completed).length)
  const pendingTasks = computed(() => tasks.value.filter((task) => !task.completed).length)
  const overdueTasks = computed(() => tasks.value.filter(isOverdue).length)
  const completionRate = computed(() =>
    totalTasks.value === 0 ? 0 : Math.round((completedTasks.value / totalTasks.value) * 100),
  )

  const priorityBreakdown = computed(() =>
    priorities.map((priority) => ({
      name: priority,
      value: tasks.value.filter((task) => task.priority === priority).length,
    })),
  )

  const recentTasks = computed(() =>
    [...tasks.value]
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
      .slice(0, 5),
  )

  const tasksByCategory = (category: TaskCategory) =>
    computed(() => tasks.value.filter((task) => task.category === category))

  const boardStats = (category: TaskCategory) =>
    computed(() => {
      const boardTasks = tasks.value.filter((task) => task.category === category)
      const completed = boardTasks.filter((task) => task.completed).length

      return {
        total: boardTasks.length,
        completed,
        progress: boardTasks.length === 0 ? 0 : Math.round((completed / boardTasks.length) * 100),
      }
    })

  const addTask = (input: TaskFormInput) => {
    tasks.value.unshift(createTask(input))
  }

  const updateTask = (id: string, input: Partial<TaskFormInput>) => {
    const index = tasks.value.findIndex((task) => task.id === id)
    if (index === -1) return

    tasks.value[index] = {
      ...tasks.value[index],
      ...input,
      updatedAt: new Date().toISOString(),
    }
  }

  const deleteTask = (id: string) => {
    tasks.value = tasks.value.filter((task) => task.id !== id)
  }

  const toggleTask = (id: string) => {
    const task = tasks.value.find((item) => item.id === id)
    if (!task) return

    updateTask(id, { completed: !task.completed })
  }

  const reorderTasksInCategory = (category: TaskCategory, orderedIds: string[]) => {
    const orderedTasks = orderedIds
      .map((id) => tasks.value.find((task) => task.id === id && task.category === category))
      .filter((task): task is Task => Boolean(task))

    if (orderedTasks.length === 0) return

    let nextIndex = 0
    tasks.value = tasks.value.map((task) => {
      if (task.category !== category) return task
      return orderedTasks[nextIndex++] ?? task
    })
  }

  const resetSampleData = () => {
    tasks.value = createSampleTasks()
  }

  return {
    categories,
    tasks,
    totalTasks,
    completedTasks,
    pendingTasks,
    overdueTasks,
    completionRate,
    priorityBreakdown,
    recentTasks,
    isOverdue,
    tasksByCategory,
    boardStats,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
    reorderTasksInCategory,
    resetSampleData,
  }
})
