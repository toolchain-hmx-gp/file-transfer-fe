<template>
  <div class="glass-card p-8">
    <!-- Header -->
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-xl font-bold text-gray-800">上传历史</h2>
      <button
        v-if="history.length > 0"
        @click="handleClearHistory"
        class="text-sm text-red-500 hover:text-red-600 transition-colors"
      >
        清除记录
      </button>
    </div>

    <!-- Empty State -->
    <div
      v-if="history.length === 0"
      class="text-center py-12"
    >
      <div class="w-20 h-20 mx-auto rounded-full bg-gray-100 flex items-center justify-center mb-4">
        <svg
          class="w-10 h-10 text-gray-400"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fill-rule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
            clip-rule="evenodd"
          />
        </svg>
      </div>
      <p class="text-gray-500">暂无上传历史</p>
    </div>

    <!-- History List -->
    <div
      v-else
      class="space-y-3 max-h-[500px] overflow-y-auto scrollbar-thin"
    >
      <HistoryItem
        v-for="item in history"
        :key="item.id"
        :item="item"
        @download="handleDownload"
        @delete="handleDelete"
      />
    </div>
  </div>
</template>

<script setup>
import HistoryItem from './HistoryItem.vue'

const props = defineProps({
  history: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits(['clear', 'delete'])

function handleDownload(item) {
  // Download functionality not implemented in this phase
  console.log('Download:', item)
}

function handleDelete(item) {
  emit('delete', item.id)
}

function handleClearHistory() {
  emit('clear')
}
</script>
