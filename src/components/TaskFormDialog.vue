<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { ElMessage } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'

import { useTaskStore } from '@/stores/taskStore'
import type { Task, TaskFormInput } from '@/types/task'

const props = defineProps<{
  modelValue: boolean
  task?: Task | null
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  saved: []
}>()

const taskStore = useTaskStore()
const formRef = ref<FormInstance>()

const emptyForm = (): TaskFormInput => {
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)

  return {
    title: '',
    description: '',
    dueDate: tomorrow.toISOString().slice(0, 10),
    priority: 'Medium',
    category: 'Work',
    completed: false,
  }
}

const form = reactive<TaskFormInput>(emptyForm())

const isEditing = computed(() => Boolean(props.task))
const dialogTitle = computed(() => (isEditing.value ? 'Edit Task' : 'Create Task'))

const rules: FormRules<TaskFormInput> = {
  title: [{ required: true, message: 'Please enter a task title', trigger: 'blur' }],
  description: [{ required: true, message: 'Please enter a description', trigger: 'blur' }],
  dueDate: [{ required: true, message: 'Please select a due date', trigger: 'change' }],
  priority: [{ required: true, message: 'Please select a priority', trigger: 'change' }],
  category: [{ required: true, message: 'Please select a category', trigger: 'change' }],
}

const taskToForm = (task: Task): TaskFormInput => ({
  title: task.title,
  description: task.description,
  dueDate: task.dueDate,
  priority: task.priority,
  category: task.category,
  completed: task.completed,
})

watch(
  () => props.modelValue,
  (isOpen) => {
    if (!isOpen) return

    Object.assign(form, props.task ? taskToForm(props.task) : emptyForm())
    formRef.value?.clearValidate()
  },
)

const closeDialog = () => {
  emit('update:modelValue', false)
}

const submitForm = async () => {
  await formRef.value?.validate()
  const payload = { ...form }

  if (props.task) {
    taskStore.updateTask(props.task.id, payload)
    ElMessage.success('Task updated')
  } else {
    taskStore.addTask(payload)
    ElMessage.success('Task created')
  }

  emit('saved')
  closeDialog()
}
</script>

<template>
  <el-dialog
    :model-value="modelValue"
    :title="dialogTitle"
    width="min(92vw, 640px)"
    destroy-on-close
    @update:model-value="emit('update:modelValue', $event)"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-position="top">
      <el-form-item label="Title" prop="title">
        <el-input v-model="form.title" placeholder="e.g. Finalize dashboard copy" maxlength="80" show-word-limit />
      </el-form-item>

      <el-form-item label="Description" prop="description">
        <el-input
          v-model="form.description"
          type="textarea"
          :rows="4"
          placeholder="Add the detail someone would need to complete this task."
          maxlength="240"
          show-word-limit
        />
      </el-form-item>

      <div class="grid gap-4 sm:grid-cols-3">
        <el-form-item label="Due Date" prop="dueDate">
          <el-date-picker v-model="form.dueDate" class="w-full" type="date" value-format="YYYY-MM-DD" placeholder="Select date" />
        </el-form-item>

        <el-form-item label="Priority" prop="priority">
          <el-select v-model="form.priority" class="w-full">
            <el-option label="High" value="High" />
            <el-option label="Medium" value="Medium" />
            <el-option label="Low" value="Low" />
          </el-select>
        </el-form-item>

        <el-form-item label="Category" prop="category">
          <el-select v-model="form.category" class="w-full">
            <el-option label="Work" value="Work" />
            <el-option label="Personal" value="Personal" />
            <el-option label="Shopping" value="Shopping" />
          </el-select>
        </el-form-item>
      </div>

      <el-form-item label="Status">
        <el-switch v-model="form.completed" active-text="Completed" inactive-text="Active" />
      </el-form-item>
    </el-form>

    <template #footer>
      <div class="flex justify-end gap-2">
        <el-button @click="closeDialog">Cancel</el-button>
        <el-button type="primary" @click="submitForm">{{ isEditing ? 'Save Changes' : 'Create Task' }}</el-button>
      </div>
    </template>
  </el-dialog>
</template>
