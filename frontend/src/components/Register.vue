<script setup>
import { reactive } from 'vue'
import { useAuth } from '../composables/useAuth'

const { register, loading, error } = useAuth()

const form = reactive({
  name: '',
  email: '',
  password: '',
})

const submit = () => {
  register(form)
}
</script>

<template>
  <div class="auth-container">
    <h2>Register</h2>

    <p v-if="error" class="error">{{ error }}</p>

    <form @submit.prevent="submit">
      <input v-model="form.name" type="text" placeholder="Name" required />
      <input v-model="form.email" type="email" placeholder="Email" required />
      <input v-model="form.password" type="password" placeholder="Password" required />

      <button :disabled="loading">
        {{ loading ? 'Creating...' : 'Register' }}
      </button>
    </form>
  </div>
</template>
