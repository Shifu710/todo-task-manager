<script setup lang="ts">
import { computed, ref } from 'vue'
import { useDark, useToggle } from '@vueuse/core'
import { CircleCheck, Menu, Moon, Plus, Sunny } from '@element-plus/icons-vue'

const emit = defineEmits<{
  'add-task': []
}>()

const isDark = useDark()
const toggleDark = useToggle(isDark)
const isMobileMenuOpen = ref(false)

const navItems = [
  { label: 'Dashboard', to: '/' },
  { label: 'Boards', to: '/boards' },
  { label: 'All Tasks', to: '/tasks' },
]

const darkModeLabel = computed(() => (isDark.value ? 'Switch to light mode' : 'Switch to dark mode'))
</script>

<template>
  <header class="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
    <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
      <RouterLink to="/" class="flex min-w-0 items-center gap-3">
        <span class="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-emerald-600 text-white shadow-soft">
          <el-icon :size="22">
            <CircleCheck />
          </el-icon>
        </span>
        <span class="truncate text-lg font-semibold tracking-normal">TaskFlow Manager</span>
      </RouterLink>

      <nav class="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white"
          active-class="bg-slate-100 text-slate-950 dark:bg-slate-900 dark:text-white"
        >
          {{ item.label }}
        </RouterLink>
      </nav>

      <div class="flex items-center gap-2">
        <el-tooltip :content="darkModeLabel">
          <el-button circle :aria-label="darkModeLabel" @click="toggleDark()">
            <el-icon>
              <Moon v-if="!isDark" />
              <Sunny v-else />
            </el-icon>
          </el-button>
        </el-tooltip>

        <el-button type="primary" :icon="Plus" class="hidden sm:inline-flex" @click="emit('add-task')">
          Add Task
        </el-button>

        <el-button class="md:hidden" circle aria-label="Open navigation" @click="isMobileMenuOpen = !isMobileMenuOpen">
          <el-icon>
            <Menu />
          </el-icon>
        </el-button>
      </div>
    </div>

    <div v-if="isMobileMenuOpen" class="border-t border-slate-200 px-4 py-3 dark:border-slate-800 md:hidden">
      <nav class="grid gap-2" aria-label="Mobile navigation">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white"
          active-class="bg-slate-100 text-slate-950 dark:bg-slate-900 dark:text-white"
          @click="isMobileMenuOpen = false"
        >
          {{ item.label }}
        </RouterLink>
        <el-button type="primary" :icon="Plus" class="mt-1 w-full" @click="emit('add-task')">
          Add Task
        </el-button>
      </nav>
    </div>
  </header>
</template>
