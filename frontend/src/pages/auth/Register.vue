<script setup>
import { reactive } from "vue";

import AuthForm from "../../components/AuthForm.vue";
import { useAuth } from "../../composables/useAuth";

const { register, loading, error } = useAuth();

const form = reactive({
  name: "",
  email: "",
  mobile: "",
  password: "",
});
</script>

<template>
  <AuthForm title="Create Account">
    <form @submit.prevent="register(form)" class="space-y-4">
      <input v-model="form.name" placeholder="Full Name" class="input" />
      <input v-model="form.email" placeholder="Email" class="input" />
      <input v-model="form.mobile" placeholder="Mobile" class="input" />
      <input v-model="form.password" type="password" placeholder="Password" class="input" />

      <p v-if="error" class="text-red-500">{{ error }}</p>

      <button class="btn" :disabled="loading">
        {{ loading ? "Creating..." : "Register" }}
      </button>
    </form>
  </AuthForm>
</template>
