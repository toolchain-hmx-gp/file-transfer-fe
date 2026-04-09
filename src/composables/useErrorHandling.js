import { ref } from 'vue'

export function useErrorHandling() {
  const errors = ref([])

  // 添加错误
  function addError(message, type = 'error') {
    const error = {
      id: Date.now(),
      message,
      type,
    }
    errors.value.push(error)
  }

  // 移除错误
  function removeError(id) {
    errors.value = errors.value.filter(error => error.id !== id)
  }

  // 清除所有错误
  function clearErrors() {
    errors.value = []
  }

  return {
    errors,
    addError,
    removeError,
    clearErrors,
  }
}
