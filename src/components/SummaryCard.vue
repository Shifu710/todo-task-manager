<script setup lang="ts">
import type { Component } from 'vue'

defineProps<{
  title: string
  value: string | number
  caption: string
  icon: Component
  tone: 'emerald' | 'blue' | 'amber' | 'rose'
}>()

const toneClasses = {
  emerald: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300',
  blue: 'bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300',
  amber: 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300',
  rose: 'bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300',
}
</script>

<template>
  <section class="rounded-lg border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
    <div class="flex items-start justify-between gap-4">
      <div class="min-w-0">
        <p class="text-sm font-medium text-slate-500 dark:text-slate-400">{{ title }}</p>
        <p class="mt-3 text-3xl font-semibold tracking-normal text-slate-950 dark:text-white">{{ value }}</p>
        <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">{{ caption }}</p>
      </div>
      <span class="grid h-11 w-11 shrink-0 place-items-center rounded-lg" :class="toneClasses[tone]">
        <el-icon :size="22">
          <component :is="icon" />
        </el-icon>
      </span>
    </div>
  </section>
</template>
