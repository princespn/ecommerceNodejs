<script setup>
import { ref } from "vue";
import AuthForm from "../../components/AuthForm.vue";
import { useAuth } from "../../composables/useAuth";

const { login, loading, error } = useAuth();

const email = ref("");
const password = ref("");
</script>

<template>
  <AuthForm title="Login">
    <form @submit.prevent="login(email, password)" class="space-y-4">
      <input v-model="email" type="email" placeholder="Email" class="input" />
      <input v-model="password" type="password" placeholder="Password" class="input" />

      <p v-if="error" class="text-red-500">{{ error }}</p>

      <button class="btn" :disabled="loading">
        {{ loading ? "Logging in..." : "Login" }}
      </button>
    </form>
  </AuthForm>
</template>
