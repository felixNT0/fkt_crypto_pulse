import { defineStore } from 'pinia'

interface User {
  id: string
  name: string
  email: string
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: { id: '1', name: 'Demo User', email: 'demo@example.com' } as User | null,
    isAuthenticated: true,
    loading: false
  }),
  actions: {
    async login(email: string) {
      this.loading = true
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      this.user = {
        id: '1',
        name: 'Demo User',
        email: email
      }
      this.isAuthenticated = true
      this.loading = false
    },
    logout() {
      this.user = null
      this.isAuthenticated = false
    }
  }
})
