<script setup lang="ts">
import { repository, sponsor, support } from '../data/site'
</script>

<template>
  <footer class="wrap">
    <span>Dotnote</span>
    <nav aria-label="Footer"><RouterLink to="/docs">Docs</RouterLink><a :href="repository">Source</a><a class="button sponsor" :href="sponsor">Sponsor on GitHub</a><a class="button coffee" :href="support">Buy me a coffee</a></nav>
  </footer>
</template>

<style scoped>
footer { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; padding-block: 28px; border-top: 1px solid var(--line); font-size: 15px; color: var(--ink-soft); }
nav { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 24px; }
.coffee, .sponsor { min-height: 40px; padding: 0 18px; }
.coffee { color: var(--on-violet); }
.sponsor, .sponsor:hover { background: none; box-shadow: inset 0 0 0 1.5px var(--violet); color: inherit; }
.sponsor:hover { color: var(--violet); }
a { color: inherit; }
</style>
