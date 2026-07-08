<script setup>
defineProps(['message'])
</script>

<template>
  <h1 class="text-2xl font-bold mb-4">
    About
  </h1>
  <p>{{ message }}</p>
  <p class="mt-4 text-sm text-muted">
    If you navigated here from the mobile menu and it's still open, that's the bug &mdash;
    <a
      href="https://github.com/nuxt/ui/issues/6695"
      target="_blank"
      class="underline"
    >nuxt/ui#6695</a>.
  </p>
</template>
