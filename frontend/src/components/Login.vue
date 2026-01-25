<script setup>
import { reactive } from 'vue'
import { useAuth } from '../composables/useAuth'

const { login, loading, error } = useAuth()

const form = reactive({
  email: '',
  password: '',
})

const submit = () => {
  login(form)
}
</script>

<template>
  <div class="auth-container">
    <h2>Login</h2>

    <p v-if="error" class="error">{{ error }}</p>

    <form @submit.prevent="submit">
      <input v-model="form.email" type="email" placeholder="Email" required />
      <input v-model="form.password" type="password" placeholder="Password" required />

      <button :disabled="loading">
        {{ loading ? 'Logging in...' : 'Login' }}
      </button>
    </form>
  </div>
</template>
