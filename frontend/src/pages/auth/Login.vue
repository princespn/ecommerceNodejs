<script setup>
import { ref, watch } from "vue";
import { useRouter } from "vue-router";
import AuthForm from "../../components/AuthForm.vue";
import { useAuth } from "../../composables/useAuth";

const router = useRouter();
const { login, loading, error, user } = useAuth();

const email = ref("");
const password = ref("");


watch(user, (newUser) => {
  if (newUser) {
    router.push("/dashboard");
  }
});
</script>

<template>
  <AuthForm title="Login">
    <form @submit.prevent="login(email, password)" class="space-y-4">
      <input
        v-model="email"
        type="email"
        placeholder="Email"
        class="input"
        required
      />

      <input
        v-model="password"
        type="password"
        placeholder="Password"
        class="input"
        required
      />

      <p v-if="error" class="text-red-500">
        {{ error }}
      </p>

      <button class="btn w-full" :disabled="loading">
        {{ loading ? "Logging in..." : "Login" }}
      </button>
    </form>
  </AuthForm>
</template>
