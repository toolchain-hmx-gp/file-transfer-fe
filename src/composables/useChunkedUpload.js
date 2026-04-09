import { ref } from 'vue'
import { uploadChunk, mergeFile } from '@/services/fileUploadService.js'

export function useChunkedUpload() {
  const uploadState = ref('idle') // idle, uploading, completed, failed
  const currentChunk = ref(0)
  const totalChunks = ref(0)
  const uploadProgress = ref(0)
  const uploadedFile = ref(null)
  const uploadSpeed = ref(0)
  const abortController = ref(null)

  const CHUNK_SIZE = 10 * 1024 * 1024 // 10MB

  // 开始上传
  async function startUpload(file) {
    try {
      uploadState.value = 'uploading'
      abortController.value = new AbortController()

      // 计算总分片数
      totalChunks.value = Math.ceil(file.size / CHUNK_SIZE)

      // 顺序上传所有分片
      for (let i = 0; i < totalChunks.value; i++) {
        if (abortController.value?.signal.aborted) {
          throw new Error('Upload cancelled')
        }

        currentChunk.value = i + 1

        // 读取分片
        const start = i * CHUNK_SIZE
        const end = Math.min(start + CHUNK_SIZE, file.size)
        const chunk = file.slice(start, end)

        // 上传分片
        await uploadChunk(chunk, file.name, i, totalChunks.value, abortController.value.signal)

        // 更新进度
        uploadProgress.value = ((i + 1) / totalChunks.value) * 100
      }

      // 所有分片上传完成，请求合并
      const mergeResult = await mergeFile(file.name, totalChunks.value)

      // 上传成功
      uploadState.value = 'completed'
      uploadedFile.value = {
        name: file.name,
        size: file.size,
        url: mergeResult.data.fileUrl,
        uploadedAt: new Date().toISOString(),
      }

      return mergeResult
    } catch (error) {
      if (error.name !== 'AbortError') {
        uploadState.value = 'failed'
        throw error
      }
      return null
    } finally {
      abortController.value = null
    }
  }

  // 取消上传
  function cancelUpload() {
    if (abortController.value) {
      abortController.value.abort()
      uploadState.value = 'idle'
      currentChunk.value = 0
      uploadProgress.value = 0
      uploadedFile.value = null
    }
  }

  // 重置状态
  function resetUpload() {
    uploadState.value = 'idle'
    currentChunk.value = 0
    totalChunks.value = 0
    uploadProgress.value = 0
    uploadedFile.value = null
    uploadSpeed.value = 0
  }

  return {
    uploadState,
    currentChunk,
    totalChunks,
    uploadProgress,
    uploadedFile,
    uploadSpeed,
    startUpload,
    cancelUpload,
    resetUpload,
  }
}
