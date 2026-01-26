<script setup lang="ts">
defineProps<{ title: string }>();
</script>

<template>
  <div>
    <h2 class="text-xl font-semibold mb-4 text-center">{{ title }}</h2>
    <slot />
  </div>
</template>
