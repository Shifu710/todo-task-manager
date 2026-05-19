<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useDark, useResizeObserver } from '@vueuse/core'
import * as echarts from 'echarts'
import { CircleCheck, Clock, List, Warning } from '@element-plus/icons-vue'

import EmptyState from '@/components/EmptyState.vue'
import SummaryCard from '@/components/SummaryCard.vue'
import TaskCard from '@/components/TaskCard.vue'
import TaskFormDialog from '@/components/TaskFormDialog.vue'
import { useTaskStore } from '@/stores/taskStore'
import type { Task } from '@/types/task'

const taskStore = useTaskStore()
const isDark = useDark()
const chartEl = ref<HTMLElement | null>(null)
const isDialogOpen = ref(false)
const editingTask = ref<Task | null>(null)
let chart: echarts.ECharts | null = null

const recentTasks = computed(() => taskStore.recentTasks)

const chartTextColor = computed(() => (isDark.value ? '#cbd5e1' : '#475569'))

const updateChart = () => {
  if (!chart) return

  chart.setOption({
    color: ['#ef4444', '#f97316', '#22c55e'],
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c} ({d}%)',
    },
    legend: {
      bottom: 0,
      left: 'center',
      itemWidth: 10,
      itemHeight: 10,
      textStyle: {
        color: chartTextColor.value,
        fontSize: 12,
      },
    },
    series: [
      {
        name: 'Priority',
        type: 'pie',
        radius: ['48%', '72%'],
        center: ['50%', '43%'],
        avoidLabelOverlap: true,
        label: {
          show: false,
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 14,
            fontWeight: 600,
          },
        },
        data: taskStore.priorityBreakdown,
      },
    ],
  })
}

watch(
  () => [taskStore.priorityBreakdown, isDark.value],
  () => updateChart(),
  { deep: true },
)

useResizeObserver(chartEl, () => chart?.resize())

onMounted(() => {
  if (!chartEl.value) return
  chart = echarts.init(chartEl.value)
  updateChart()
})

onBeforeUnmount(() => {
  chart?.dispose()
})

const openEditDialog = (task: Task) => {
  editingTask.value = task
  isDialogOpen.value = true
}
</script>

<template>
  <div class="space-y-6">
    <section class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p class="text-sm font-medium uppercase text-emerald-600 dark:text-emerald-400">Dashboard</p>
        <h1 class="mt-1 text-2xl font-semibold tracking-normal text-slate-950 dark:text-white">Today's task command center</h1>
      </div>
      <p class="max-w-2xl text-sm text-slate-500 dark:text-slate-400">
        Track portfolio-ready task metrics, deadlines, and priority balance from one responsive workspace.
      </p>
    </section>

    <section class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <SummaryCard title="Total Tasks" :value="taskStore.totalTasks" caption="Across every board" :icon="List" tone="blue" />
      <SummaryCard title="Completed" :value="taskStore.completedTasks" caption="Finished and archived in place" :icon="CircleCheck" tone="emerald" />
      <SummaryCard title="Pending" :value="taskStore.pendingTasks" caption="Still waiting for action" :icon="Clock" tone="amber" />
      <SummaryCard title="Overdue" :value="taskStore.overdueTasks" caption="Needs attention now" :icon="Warning" tone="rose" />
    </section>

    <section class="grid gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.65fr)]">
      <div class="rounded-lg border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 class="text-base font-semibold text-slate-950 dark:text-white">Overall Completion</h2>
            <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">Progress updates automatically as tasks are completed.</p>
          </div>
          <span class="text-3xl font-semibold tracking-normal text-emerald-600 dark:text-emerald-400">{{ taskStore.completionRate }}%</span>
        </div>
        <el-progress class="mt-6" :percentage="taskStore.completionRate" :stroke-width="14" :show-text="false" striped striped-flow />
      </div>

      <div class="rounded-lg border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
        <h2 class="text-base font-semibold text-slate-950 dark:text-white">Priority Breakdown</h2>
        <div ref="chartEl" class="mt-2 h-64 w-full" aria-label="Priority breakdown donut chart" />
      </div>
    </section>

    <section class="rounded-lg border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
      <div class="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 class="text-base font-semibold text-slate-950 dark:text-white">Recent Tasks</h2>
          <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">The latest tasks by update time.</p>
        </div>
        <RouterLink to="/tasks" class="text-sm font-medium text-emerald-600 hover:text-emerald-700 dark:text-emerald-400">
          View all tasks
        </RouterLink>
      </div>

      <TransitionGroup v-if="recentTasks.length" tag="div" name="task-list" class="grid gap-3 lg:grid-cols-2">
        <TaskCard v-for="task in recentTasks" :key="task.id" :task="task" @edit="openEditDialog" />
      </TransitionGroup>
      <EmptyState v-else title="No tasks yet" description="Create your first task to populate the dashboard." />
    </section>

    <TaskFormDialog v-model="isDialogOpen" :task="editingTask" @saved="editingTask = null" @update:model-value="!$event && (editingTask = null)" />
  </div>
</template>
