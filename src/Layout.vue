<script setup>
import { Link } from '@inertiajs/vue3'
</script>

<template>
  <UApp>
    <UHeader>
      <template #title>
        nuxt/ui#6695
      </template>

      <template #right>
        <Link href="/" class="text-sm font-medium">
          Home
        </Link>
        <Link href="/about" class="text-sm font-medium">
          About
        </Link>
      </template>

      <template #body>
        <div class="flex flex-col gap-4">
          <Link href="/" class="text-base font-medium">
            Home
          </Link>
          <Link href="/about" class="text-base font-medium">
            About
          </Link>
        </div>
      </template>
    </UHeader>

    <UMain>
      <UContainer class="py-10">
        <slot />
      </UContainer>
    </UMain>
  </UApp>
</template>
