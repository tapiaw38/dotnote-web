<script setup lang="ts">
import { useHead } from '@unhead/vue'
useHead({ title: 'Page not found · Dotnote' })
</script>

<template>
  <section class="wrap missing">
    <h1>This page isn’t here</h1>
    <p>It may have moved. The documentation lists everything we have.</p>
    <RouterLink class="button" to="/docs">Open the docs</RouterLink>
  </section>
</template>

<style scoped>
.missing { padding-block: 120px; }
h1 { font-size: clamp(2rem, 6vw, 3.4rem); }
p { margin: 16px 0 28px; color: var(--ink-soft); }
</style>
