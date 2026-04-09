// API基础配置 - 使用 Vite 代理
const API_BASE_URL = ''
const UPLOAD_ENDPOINT = '/api/file/chunk'
const MERGE_ENDPOINT = '/api/file/merge'

/**
 * 上传文件分片
 * @param {Blob} chunkData - 分片数据
 * @param {string} fileName - 原始文件名
 * @param {number} chunkIndex - 当前分片索引
 * @param {number} totalChunks - 总分片数量
 * @param {AbortSignal} signal - 用于取消请求
 * @returns {Promise<{code: number, message: string, data: any}>}
 */
export async function uploadChunk(chunkData, fileName, chunkIndex, totalChunks, signal) {
  const formData = new FormData()
  formData.append('file', chunkData)
  formData.append('file_name', fileName)
  formData.append('chunk_index', chunkIndex)
  formData.append('total_chunks', totalChunks)

  try {
    const response = await fetch(`${API_BASE_URL}${UPLOAD_ENDPOINT}`, {
      method: 'POST',
      body: formData,
      signal,
    })

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.message || '分片上传失败')
    }

    return result
  } catch (error) {
    if (error.name === 'AbortError') {
      throw error
    }
    throw new Error(`网络错误: ${error.message}`)
  }
}

/**
 * 合并文件
 * @param {string} fileName - 文件名
 * @param {number} totalChunks - 总分片数量
 * @returns {Promise<{code: number, message: string, data: {fileUrl: string, fileSize: number}}>}
 */
export async function mergeFile(fileName, totalChunks) {
  try {
    const response = await fetch(`${API_BASE_URL}${MERGE_ENDPOINT}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fileName,
        totalChunks,
      }),
    })

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.message || '文件合并失败')
    }

    return result
  } catch (error) {
    throw new Error(`合并错误: ${error.message}`)
  }
}

/**
 * 下载文件
 * @param {string} fileName - 文件名
 */
export function downloadFile(fileName) {
  const url = `${API_BASE_URL}/uploads/${fileName}`
  window.open(url, '_blank')
}

/**
 * 格式化文件大小
 * @param {number} bytes - 字节数
 * @returns {string} 格式化后的文件大小
 */
export function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
}
