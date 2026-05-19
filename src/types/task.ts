export type TaskPriority = 'High' | 'Medium' | 'Low'

export type TaskCategory = 'Work' | 'Personal' | 'Shopping'

export interface Task {
  id: string
  title: string
  description: string
  dueDate: string
  priority: TaskPriority
  category: TaskCategory
  completed: boolean
  createdAt: string
  updatedAt: string
}

export interface TaskFormInput {
  title: string
  description: string
  dueDate: string
  priority: TaskPriority
  category: TaskCategory
  completed: boolean
}

export type TaskFilter = 'All' | 'Active' | 'Completed' | 'Overdue'
