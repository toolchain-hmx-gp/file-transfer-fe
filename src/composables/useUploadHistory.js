import { ref } from 'vue'

const STORAGE_KEY = 'uploadHistory'

export function useUploadHistory() {
  const history = ref([])

  // 加载历史记录
  function loadHistory() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        history.value = JSON.parse(stored)
      }
    } catch (error) {
      console.error('Failed to load upload history:', error)
    }
  }

  // 保存历史记录
  function saveHistory() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history.value))
    } catch (error) {
      console.error('Failed to save upload history:', error)
    }
  }

  // 添加记录
  function addToHistory(file) {
    const record = {
      id: Date.now(),
      name: file.name,
      size: file.size,
      url: file.url,
      uploadedAt: file.uploadedAt,
    }
    history.value.unshift(record)
    saveHistory()
  }

  // 删除记录
  function removeFromHistory(id) {
    history.value = history.value.filter(record => record.id !== id)
    saveHistory()
  }

  // 清除所有记录
  function clearHistory() {
    history.value = []
    saveHistory()
  }

  // 初始化时加载
  loadHistory()

  return {
    history,
    addToHistory,
    removeFromHistory,
    clearHistory,
  }
}
