import { ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '../api/axios'

interface LoginPayload {
  email: string
  password: string
}

interface RegisterPayload {
  name: string
  email: string
  password: string
}

const user = ref<any>(null)
const loading = ref(false)
const error = ref<string | null>(null)

export function useAuth() {
  const router = useRouter() 
  const login = async (payload: LoginPayload) => {
    loading.value = true
    error.value = null

    try {
      const { data } = await api.post('/login', payload)
      user.value = data.user
      router.push('/dashboard')
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Login failed'
    } finally {
      loading.value = false
    }
  }

  
  const register = async (payload: RegisterPayload) => {
    loading.value = true
    error.value = null

    try {
      const { data } = await api.post('/register', payload)
      user.value = data.user
      router.push('/login')
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Registration failed'
    } finally {
      loading.value = false
    }
  }


  const logout = async () => {
    await api.post('/users/logout')
    user.value = null
    router.push('/login')
  }

  return {user, loading, error,  login, register,  logout }
}
