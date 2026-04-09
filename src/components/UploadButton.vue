<template>
  <button
    :disabled="disabled || loading"
    @click="$emit('click')"
    class="glass-button px-6 py-3 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2 min-w-[120px]"
    :class="{
      'bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/30 cursor-pointer': !disabled && !loading,
      'bg-gray-300 text-gray-500 cursor-not-allowed': disabled,
      'bg-primary/80 text-white cursor-wait': loading,
    }"
  >
    <!-- Loading Spinner -->
    <svg
      v-if="loading"
      class="animate-spin w-5 h-5"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        class="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        stroke-width="4"
      ></circle>
      <path
        class="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      ></path>
    </svg>

    <!-- Upload Icon (when not loading) -->
    <svg
      v-else
      class="w-5 h-5"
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

    <!-- Text -->
    <span>{{ loading ? '上传中...' : '开始上传' }}</span>
  </button>
</template>

<script setup>
defineProps({
  disabled: {
    type: Boolean,
    default: false,
  },
  loading: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['click'])
</script>

<style scoped>
/* Loading animation */
@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.animate-spin {
  animation: spin 1s linear infinite;
}

@media (prefers-reduced-motion: reduce) {
  .animate-spin {
    animation: none;
  }
}
</style>
