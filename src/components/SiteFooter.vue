<script setup lang="ts">
import { repository } from '../data/site'
</script>

<template>
  <footer>
    <div class="wrap row">
      <p>Dotnote runs on Linux, on Wayland and X11.</p>
      <nav aria-label="Footer">
        <RouterLink to="/docs">Docs</RouterLink>
        <RouterLink to="/docs/data">Your data</RouterLink>
        <a :href="`${repository}/issues`">Report a problem</a>
      </nav>
    </div>
  </footer>
</template>

<style scoped>
footer { border-top: 1px solid var(--line); color: var(--ink-soft); }
.row { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px 32px; padding-block: 32px; }
p { margin: 0; }
nav { display: flex; flex-wrap: wrap; gap: 8px 24px; }
a { color: inherit; }
a:hover { color: var(--violet); }
</style>
