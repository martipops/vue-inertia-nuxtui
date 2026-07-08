<script setup>
defineProps(['message'])
</script>

<template>
  <h1 class="text-2xl font-bold mb-4">
    Home
  </h1>
  <p>{{ message }}</p>
  <p class="mt-4 text-sm text-muted">
    Shrink the preview pane so the header collapses into its mobile menu, open the menu, then
    click "About" in the menu body. The menu should close automatically
    (<code>autoClose</code> defaults to <code>true</code>) but doesn't &mdash;
    <a
      href="https://github.com/nuxt/ui/issues/6695"
      target="_blank"
      class="underline"
    >nuxt/ui#6695</a>.
  </p>
</template>
