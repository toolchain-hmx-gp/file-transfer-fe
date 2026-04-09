<template>
  <TransitionGroup
    name="error"
    tag="div"
    class="fixed top-4 right-4 z-50 space-y-2"
  >
    <div
      v-for="error in errors"
      :key="error.id"
      class="glass-card p-4 max-w-md flex items-center gap-3 border-red-200/50 bg-red-50/80"
    >
      <!-- Error Icon -->
      <svg
        class="w-5 h-5 text-red-500 flex-shrink-0"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path
          fill-rule="evenodd"
          d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
          clip-rule="evenodd"
        />
      </svg>

      <!-- Error Message -->
      <p class="flex-1 text-sm text-red-700">{{ error.message }}</p>

      <!-- Close Button -->
      <button
        @click="$emit('dismiss', error.id)"
        class="text-red-400 hover:text-red-600 transition-colors duration-200"
      >
        <svg
          class="w-4 h-4"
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
  </TransitionGroup>
</template>

<script setup>
defineProps({
  errors: {
    type: Array,
    required: true,
  },
})

defineEmits(['dismiss'])
</script>

<style scoped>
.error-enter-active,
.error-leave-active {
  transition: all 0.3s ease;
}

.error-enter-from {
  opacity: 0;
  transform: translateX(20px);
}

.error-leave-to {
  opacity: 0;
  transform: translateX(20px);
}
</style>
