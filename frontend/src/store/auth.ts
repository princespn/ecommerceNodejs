import { defineStore } from 'pinia'
import api from '../api/axios'
import router from '../router/index'

interface User {
  id: string
  name: string
  email: string
  role?: 'user' | 'admin'
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as User | null,
    loading: false,
    initialized: false,
  }),

  getters: {
    isAuthenticated: (state) => !!state.user,
    isAdmin: (state) => state.user?.role === 'admin',
  },

  actions: {
    async register(payload: {
      name: string
      email: string
      password: string
      mobile: string
    }) {
      this.loading = true
      try {
        await api.post('/register', payload)
        await this.fetchUser()
        router.push('/dashboard')
      } finally {
        this.loading = false
      }
    },

    async login(payload: { email: string; password: string }) {
      this.loading = true
      try {
        await api.post('/login', payload)
        await this.fetchUser()
        router.push('/dashboard')
      } finally {
        this.loading = false
      }
    },

    async fetchUser() {
      try {
        const { data } = await api.get('/users/me')
        this.user = data.user
      } catch {
        this.user = null
      } finally {
        this.initialized = true
      }
    },

    async logout() {
      await api.post('/logout')
      this.user = null
      router.push('/login')
    },
  },
})
