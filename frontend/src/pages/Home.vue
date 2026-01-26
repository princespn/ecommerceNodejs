<script setup>
import Login from "../pages/auth/Login.vue"
import Register from "../pages/auth/Register.vue";
import { useAuthTabs } from "../composables/useAuthTabs";

const {
  activeTab,
  switchToLogin,
  switchToRegister,
} = useAuthTabs();
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="w-full max-w-2xl bg-white p-6 rounded shadow">

      <!-- Tabs -->
      <div class="flex justify-center mb-6 border-b">
        <button
          @click="switchToLogin"
          class="px-6 py-2 font-medium"
          :class="activeTab === 'login'
            ? 'border-b-2 border-blue-600 text-blue-600'
            : 'text-gray-500'"
        >
          Login
        </button>

        <button
          @click="switchToRegister"
          class="px-6 py-2 font-medium"
          :class="activeTab === 'register'
            ? 'border-b-2 border-blue-600 text-blue-600'
            : 'text-gray-500'"
        >
          Sign Up
        </button>
      </div>

      <!-- Pages -->
      <Login v-if="activeTab === 'login'" />
      <Register v-else />
    </div>
  </div>
</template>
