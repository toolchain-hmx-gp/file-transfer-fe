<template>
  <div class="space-y-4">
    <!-- Progress Bar -->
    <div class="glass-card p-4">
      <div class="flex items-center justify-between mb-2">
        <span class="text-sm font-medium text-gray-700">上传进度</span>
        <span class="text-sm font-semibold text-primary">{{ progressPercentage }}%</span>
      </div>

      <!-- Progress Bar Container -->
      <div class="h-3 bg-gray-200 rounded-full overflow-hidden">
        <div
          class="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-300 ease-out"
          :style="{ width: progressPercentage + '%' }"
        ></div>
      </div>

      <!-- Chunk Info -->
      <div class="flex items-center justify-between mt-2 text-xs text-gray-500">
        <span>分片 {{ currentChunk }} / {{ totalChunks }}</span>
        <span v-if="fileSize">已上传 {{ formatFileSize(fileSize * (progressPercentage) / 100) }}</span>
      </div>
    </div>

    <!-- Control Buttons -->
    <div class="flex items-center gap-3">
      <!-- Pause/Resume Buttons (UI only, disabled) -->
      <button
        disabled
        class="flex-1 glass-button px-4 py-2.5 rounded-lg text-sm font-medium bg-white/80 text-gray-600 hover:bg-white/90 cursor-not-allowed opacity-50 flex items-center justify-center gap-2"
        title="即将推出"
      >
        <svg
          class="w-4 h-4"
          xmlns="http://www.w3.org/2000/svg"
"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fill-rule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z"
            clip-rule="evenodd"
          />
        </svg>
        暂停
      </button>

      <button
        disabled
        class="flex-1 glass-button px-4 py-2.5 rounded-lg text-sm font-medium bg-white/80 text-gray-600 hover:bg-white/90 cursor-not-allowed opacity-50 flex items-center justify-center gap-2"
        title="即将推出"
      >
        <svg
          class="w-4 h-4"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fill-rule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
            clip-rule="evenodd"
          />
        </svg>
        继续
      </button>

      <!-- Cancel Button -->
      <button
        @click="$emit('cancel')"
        class="flex-1 glass-button px-4 py-2.5 rounded-lg text-sm font-medium bg-red-500/10 text-red-600 hover:bg-red-500/20 flex items-center justify-center gap-2"
      >
        <svg
          class="w-4 h-4"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fill-rule="evenodd"
            d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
            clip-rule="evenodd"
          />
        </svg>
        取消
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  currentChunk: {
    type: Number,
    default: 0,
  },
  totalChunks: {
    type: Number,
    default: 0,
  },
  fileSize: {
    type: Number,
    default: 0,
  },
})

defineEmits(['cancel'])

const progressPercentage = computed(() => {
  if (props.totalChunks === 0) return 0
  return Math.round((props.currentChunk / props.totalChunks) * 100)
})

function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
}
</script>
