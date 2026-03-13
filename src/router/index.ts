import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../views/Dashboard.vue'
import { useAuthStore } from '../stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'dashboard',
      component: Dashboard
    },
    {
      path: '/market',
      name: 'market',
      component: () => import('../views/Market.vue')
    },
    {
      path: '/exchange',
      name: 'exchange',
      component: () => import('../views/Exchange.vue')
    },
    {
      path: '/watchlist',
      name: 'watchlist',
      component: () => import('../views/Watchlist.vue')
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/Login.vue')
    }
  ]
})

/*
router.beforeEach((to, from, next) => {
  const auth = useAuthStore()
  if (to.name !== 'login' && !auth.isAuthenticated) {
    next({ name: 'login' })
  } else {
    next()
  }
})
*/

export default router
