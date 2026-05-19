# TaskFlow Manager

A professional Todo and Task Manager web app built with Vue 3, TypeScript, Vite, Pinia, Vue Router 4, Element Plus, Tailwind CSS, VueUse, and ECharts.

## Features

- Dashboard with task summary cards, completion progress, priority donut chart, and recent tasks
- Boards page with Work, Personal, and Shopping task boards
- Drag-and-drop task reordering inside each board with VueUse `useSortable`
- All Tasks page with an Element Plus table, search, and status filters
- Create, edit, delete, and complete tasks
- Element Plus confirmation dialog before deleting tasks
- Color-coded priority tags:
  - High: red
  - Medium: orange
  - Low: green
- Overdue task highlighting
- Strikethrough styling for completed tasks
- Smooth Vue transitions when task cards are added or removed
- Dark mode toggle powered by VueUse `useDark` and `useToggle`
- Responsive layout for desktop, tablet, and mobile
- Persistent task storage using localStorage
- Default sample tasks on first app launch

## Tech Stack

- Vue 3
- TypeScript
- Vite
- Pinia
- Vue Router 4
- Element Plus
- Tailwind CSS
- VueUse
- ECharts

## Folder Structure

```text
src/
  components/
    AppNavbar.vue
    BoardColumn.vue
    EmptyState.vue
    SummaryCard.vue
    TaskCard.vue
    TaskFormDialog.vue
  composables/
    useTasks.ts
  pages/
    AllTasksPage.vue
    BoardsPage.vue
    DashboardPage.vue
  router/
    index.ts
  stores/
    taskStore.ts
  types/
    task.ts
  App.vue
  main.ts
  styles.css
```

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Pages

### Dashboard

The dashboard shows total, completed, pending, and overdue task counts. It also includes an overall completion progress bar, an ECharts donut chart for priority distribution, and a recent tasks section.

### Boards

Tasks are grouped into three default boards: Work, Personal, and Shopping. Each board shows task counts, completed counts, progress, and draggable task cards.

### All Tasks

All tasks are displayed in an Element Plus table with columns for title, priority, due date, category, status, and actions. Users can filter by All, Active, Completed, and Overdue, or search by task title.

## Task Data

Each task includes:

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

## LocalStorage Notes

Tasks are persisted to localStorage with VueUse `useLocalStorage` under the key:

```text
taskflow.tasks
```

Sample tasks are created only when the app is opened for the first time and no saved task data exists. After that, user-created and edited tasks remain after page refreshes.

To reset the app manually during development, clear the `taskflow.tasks` key from the browser's localStorage.

## Build Notes

`npm run build` runs TypeScript checking with `vue-tsc` and then creates the Vite production build. Vite may show a chunk-size warning because Element Plus and ECharts are large dependencies; this is not a build error.
