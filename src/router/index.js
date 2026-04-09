import { createRouter, createWebHistory } from 'vue-router'
import FileUploadPage from '@/views/FileUploadPage.vue'

const routes = [
  {
    path: '/',
    name: 'FileUpload',
    component: FileUploadPage,
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
