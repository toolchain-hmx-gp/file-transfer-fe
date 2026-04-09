<template>
  <nav
    class="glass-sidebar w-64 min-h-screen fixed left-0 top-0 z-40 transition-transform duration-300"
    :class="{ '-translate-x-full': isCollapsed }"
  >
    <!-- Logo / Brand -->
    <div class="p-6 border-b border-white/20">
      <h1 class="text-xl font-semibold text-primary">文件传输</h1>
      <p class="text-xs text-gray-500 mt-1">大文件上传系统</p>
    </div>

    <!-- Navigation Menu -->
    <ul class="p-4 space-y-2">
      <li
        v-for="item in menuItems"
        :key="item.id"
      >
        <button
          @click="handleClick(item)"
          class="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 glass-button"
          :class="{
            'bg-primary/10 text-primary border border-primary/20': isActive(item),
            'text-gray-700 hover:bg-white/50': !isActive(item),
            'opacity-50 cursor-not-allowed': item.disabled,
          }"
          :disabled="item.disabled"
        >
          <!-- Icon -->
          <span v-html="item.icon" class="w-5 h-5 flex-shrink-0"></span>

          <!-- Label -->
          <span class="flex-1 text-left text-sm font-medium">{{ item.label }}</span>

          <!-- Badge -->
          <span
            v-if="item.badge"
            class="px-2 py-0.5 text-xs rounded-full bg-primary/20 text-primary"
          >
            {{ item.badge }}
          </span>
        </button>
      </li>
    </ul>

    <!-- User Section (Bottom) -->
    <div class="absolute bottom-0 left-0 right-0 p-4 border-t border-white/20">
      <div class="flex items-center gap-3 px-4 py-2">
        <div class="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
          <svg
            class="w-4 h-4 text-primary"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fill-rule="evenodd"
              d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
              clip-rule="evenodd"
            />
          </svg>
        </div>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-medium text-gray-700 truncate">用户</p>
          <p class="text-xs text-gray-500 truncate">在线</p>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()
const isCollapsed = ref(false)

const menuItems = ref([
  {
    id: 'upload',
    label: '文件上传',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
      <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd" />
    </svg>`,
    route: '/',
  },
  {
    id: 'history',
    label: '上传历史',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
      <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd" />
    </svg>`,
    route: '/history',
    badge: '即将推出',
    disabled: true,
  },
  {
    id: 'settings',
    label: '设置',
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
      <path fill-rule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.98a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.98 0a1.533 1.533 0 011.532-1.532c1.372.836 2.942-.734 2.106-2.106-.54-.886-.061-2.042.947-2.287 1.561-.379 1.561-2.6 0-2.981zm-6.617 8.833c.253-1.356.253-2.77 0-4.126a1.533 1.533 0 00-1.532-1.532c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.38-1.561 2.6 0 2.98a1.533 1.533 0 01.947 2.287c.836 1.372-.734 2.942-2.106 2.106a1.533 1.533 0 01-2.287-.947c-.38-1.56-2.6-1.56-2.98 0a1.533 1.533 0 01-1.532 1.532c-1.372.836-2.942-.734-2.106-2.106.54-.886.061-2.042.947-2.287z" clip-rule="evenodd" />
    </svg>`,
    route: '/settings',
    badge: '即将推出',
    disabled: true,
  },
])

function isActive(item) {
  return route.path === item.route
}

function handleClick(item) {
  if (item.disabled) return
  router.push(item.route)
}
</script>

<style scoped>
/* Ensure glass effect works properly */
@media (prefers-reduced-motion: reduce) {
  nav {
    transition: none;
  }
}
</style>
