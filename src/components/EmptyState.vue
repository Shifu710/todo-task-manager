<script setup lang="ts">
import { DocumentChecked } from '@element-plus/icons-vue'

defineProps<{
  title: string
  description: string
}>()
</script>

<template>
  <div class="grid min-h-40 place-items-center rounded-lg border border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center dark:border-slate-700 dark:bg-slate-900/60">
    <div>
      <span class="mx-auto grid h-12 w-12 place-items-center rounded-lg bg-white text-slate-400 shadow-sm dark:bg-slate-800">
        <el-icon :size="24">
          <DocumentChecked />
        </el-icon>
      </span>
      <h3 class="mt-4 text-sm font-semibold text-slate-900 dark:text-white">{{ title }}</h3>
      <p class="mx-auto mt-1 max-w-xs text-sm text-slate-500 dark:text-slate-400">{{ description }}</p>
    </div>
  </div>
</template>
