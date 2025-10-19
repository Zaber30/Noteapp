import { createRouter, createWebHistory } from 'vue-router'
import App from '../App.vue'
import First from '../views/First.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    
    {
      path: '/',
      name: 'second',
      component:App,
    },
    
  ],
})

export default router
