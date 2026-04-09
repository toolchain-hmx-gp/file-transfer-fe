<template>
  <div class="glass-card p-8">
    <!-- Header -->
    <div class="text-center mb-8">
      <h2 class="text-2xl font-bold text-gray-800 mb-2">文件上传</h2>
      <p class="text-gray-500">选择文件并上传到服务器</p>
    </div>

    <!-- File Selection Area -->
    <div
      @click="triggerFileSelect"
      @dragover.prevent="handleDragOver"
      @dragleave.prevent="handleDragLeave"
      @drop.prevent="handleDrop"
      class="relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200"
      :class="{
        'border-primary/50 bg-primary/5': isDragging,
        'border-gray-300 hover:border-primary/50 hover:bg-gray-50/50': !isDragging,
      }"
    >
      <!-- Hidden File Input -->
      <input
        ref="fileInput"
        type="file"
        @change="handleFileSelect"
        class="hidden"
      />

      <!-- Empty State -->
      <template v-if="!selectedFile">
        <div class="flex flex-col items-center gap-4">
          <!-- Upload Icon -->
          <div class="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            <svg
              class="w-8 h-8 text-primary"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fill-rule="evenodd"
                d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 00-1.414L11 7.414V3a1 1 0 10-2 0v4.586L7.707 6.707a1 1 0 00-1.414 0z"
                clip-rule="evenodd"
              />
            </svg>
          </div>
          <div>
            <p class="text-gray-700 font-medium">点击选择文件或拖拽到此处</p>
            <p class="text-gray-400 text-sm mt-1">支持最大 1GB 文件</p>
          </div>
        </div>
      </template>

      <!-- File Selected State -->
      <template v-else>
        <div class="flex flex-col items-center gap-4">
          <!-- File Icon -->
          <div class="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
            <svg
              class="w-8 h-8 text-green-600"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fill-rule="evenodd"
                d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z"
                clip-rule="evenodd"
              />
            </svg>
          </div>
          <div class="text-left w-full">
            <p class="text-gray-800 font-medium truncate" :title="selectedFile.name">
              {{ selectedFile.name }}
            </p>
            <div class="flex items-center gap-3 mt-1">
              <p class="text-gray-500 text-sm">{{ formatFileSize(selectedFile.size) }}</p>
              <span class="text-gray-300">|</span>
              <p class="text-gray-500 text-sm">{{ getFileType(selectedFile) }}</p>
            </div>
          </div>
          <button
            @click.stop="clearFile"
            class="text-red-500 hover:text-red-600 text-sm font-medium transition-colors"
          >
            重新选择
          </button>
        </div>
      </template>
    </div>

    <!-- Upload Button -->
    <div class="mt-8 flex justify-center">
      <UploadButton
        :disabled="!selectedFile || uploadState === 'completed'"
        :loading="uploadState === 'uploading'"
        @click="$emit('upload', selectedFile)"
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import UploadButton from './UploadButton.vue'

const fileInput = ref(null)
const selectedFile = ref(null)
const isDragging = ref(false)

const props = defineProps({
  uploadState: {
    type: String,
    default: 'idle',
  },
})

const emit = defineEmits(['upload', 'clear'])

function triggerFileSelect() {
  fileInput.value?.click()
}

function handleFileSelect(event) {
  const file = event.target.files[0]
  if (file) {
    validateAndSetFile(file)
  }
}

function handleDragOver() {
  isDragging.value = true
}

function handleDragLeave() {
  isDragging.value = false
}

function handleDrop(event) {
  isDragging.value = false
  const file = event.dataTransfer.files[0]
  if (file) {
    validateAndSetFile(file)
  }
}

function validateAndSetFile(file) {
  // Check file size (1GB limit)
  const maxFileSize = 1 * 1024 * 1024 * 1024 // 1GB
  if (file.size > maxFileSize) {
    emit('error', '文件大小超过 1GB 限制')
    return
  }

  selectedFile.value = file
}

function clearFile() {
  selectedFile.value = null
  if (fileInput.value) {
    fileInput.value.value = ''
  }
  emit('clear')
}

function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
}

function getFileType(file) {
  if (file.type) {
    const parts = file.type.split('/')
    return parts[1]?.toUpperCase() || parts[0]
  }
  const extension = file.name.split('.').pop()
  return extension?.toUpperCase() || 'FILE'
}
</script>
