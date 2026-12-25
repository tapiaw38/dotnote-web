<script setup lang="ts">
import { repository } from '../data/site'
</script>

<template>
  <footer class="wrap">
    <span>Dotnote</span>
    <nav aria-label="Footer"><RouterLink to="/docs">Docs</RouterLink><a :href="repository">Source</a></nav>
  </footer>
</template>

<style scoped>
footer { display: flex; justify-content: space-between; padding-block: 28px; border-top: 1px solid var(--line); font-size: 15px; color: var(--ink-soft); }
nav { display: flex; gap: 24px; }
a { color: inherit; }
</style>
