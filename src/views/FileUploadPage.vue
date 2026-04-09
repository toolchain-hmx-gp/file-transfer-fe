<template>
  <div class="min-h-screen bg-gradient-to-br from-background via-white to-secondary/20">
    <!-- Navigation Sidebar -->
    <NavigationSidebar />

    <!-- Main Content -->
    <main class="ml-64 p-8 pt-8">
      <div class="max-w-4xl mx-auto space-y-8">
        <!-- Page Title -->
        <div>
          <h1 class="text-3xl font-bold text-gray-800 mb-2">文件上传</h1>
          <p class="text-gray-500">上传和管理你的文件</p>
        </div>

        <!-- Success Message -->
        <Transition name="fade">
          <div
            v-if="showSuccess"
            class="glass-card p-6 bg-green-50/80 border-green-200/50"
          >
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                <svg
                  class="w-6 h-6 text-green-600"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fill-rule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clip-rule="evenodd"
                  />
                </svg>
              </div>
              <div class="flex-1">
                <h3 class="text-lg font-semibold text-green-800 mb-1">文件上传成功！</h3>
                <p class="text-green-700">
                  {{ uploadedFile?.name }} ({{ formatFileSize(uploadedFile?.size) }})
                </p>
              </div>
              <button
                @click="showSuccess = false"
                class="text-green-400 hover:text-green-600 transition-colors"
              >
                <svg
                  class="w-5 h-5"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fill-rule="evenodd"
                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                    clip-rule="evenodd"
                  />
                </svg>
              </button>
            </div>
          </div>
        </Transition>

        <!-- Upload Section -->
        <div>
          <UploadCard
            :upload-state="uploadState"
            @upload="handleUpload"
            @clear="resetUpload"
          />
        </div>

        <!-- Upload Progress -->
        <div v-if="uploadState === 'uploading'">
          <UploadProgress
            :current-chunk="currentChunk"
            :total-chunks="totalChunks"
            :file-size="selectedFileSize"
            @cancel="handleCancel"
          />
        </div>

        <!-- Upload History -->
        <UploadHistory
          :history="uploadHistory"
          @clear="handleClearHistory"
          @delete="handleDeleteHistory"
        />
      </div>
    </main>

    <!-- Error Messages -->
    <ErrorMessage
      :errors="errors"
      @dismiss="dismissError"
    />
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import NavigationSidebar from '@/components/NavigationSidebar.vue'
import UploadCard from '@/components/UploadCard.vue'
import UploadProgress from '@/components/UploadProgress.vue'
import UploadHistory from '@/components/UploadHistory.vue'
import ErrorMessage from '@/components/ErrorMessage.vue'
import { useChunkedUpload } from '@/composables/useChunkedUpload.js'
import { useErrorHandling } from '@/composables/useErrorHandling.js'
import { useUploadHistory } from '@/composables/useUploadHistory.js'

// Composables
const {
  uploadState,
  currentChunk,
  totalChunks,
  uploadedFile,
  startUpload,
  cancelUpload: cancelChunkedUpload,
  resetUpload: resetChunkedUpload,
} = useChunkedUpload()

const { errors, addError, removeError } = useErrorHandling()
const { history: uploadHistory, addToHistory, clearHistory: clearUploadHistory, removeFromHistory } = useUploadHistory()

// State
const selectedFileSize = ref(0)
const showSuccess = ref(false)

// Functions
function handleUpload(file) {
  selectedFileSize.value = file.size
  startUpload(file)
    .then((result) => {
      if (result && result.data) {
        showSuccess.value = true
        addToHistory(uploadedFile.value)
      }
    })
    .catch((error) => {
      addError(error.message, 'error')
    })
}

function handleCancel() {
  cancelChunkedUpload()
  selectedFileSize.value = 0
}

function resetUpload() {
  resetChunkedUpload()
  selectedFileSize.value = 0
  showSuccess.value = false
}

function dismissError(id) {
  removeError(id)
}

function handleClearHistory() {
  clearUploadHistory()
}

function handleDeleteHistory(id) {
  removeFromHistory(id)
}

function formatFileSize(bytes) {
  if (!bytes) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Mobile responsive */
@media (max-width: 768px) {
  main {
    margin-left: 0;
    padding: 1rem;
  }
}
</style>
