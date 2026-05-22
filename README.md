# TaskFlow Manager

A professional task management app built with Vue 3 and TypeScript. It demonstrates dashboard UI, state management, drag-and-drop task organization, persistent local data, and responsive product-style navigation.

## Live Demo

https://todo-task-manager-gilt.vercel.app/

## Highlights

- Dashboard with task totals, completion progress, overdue counts, and priority chart
- Work, Personal, and Shopping boards with draggable task cards
- All Tasks table with search and status filters
- Create, edit, delete, and complete task flows
- Confirmation dialog before destructive actions
- Dark mode powered by VueUse
- Persistent localStorage task data
- Vercel SPA rewrite configuration for direct route refresh support

## Tech Stack

- Vue 3
- TypeScript
- Vite
- Pinia
- Vue Router
- Element Plus
- Tailwind CSS
- VueUse
- ECharts
- SortableJS

## Getting Started

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Task Model

```ts
interface Task {
  id: string
  title: string
  description: string
  dueDate: string
  priority: 'High' | 'Medium' | 'Low'
  category: 'Work' | 'Personal' | 'Shopping'
  completed: boolean
  createdAt: string
  updatedAt: string
}
```

## Notes

Tasks are stored in localStorage under `taskflow.tasks`. Sample data is created only when no saved task data exists.
