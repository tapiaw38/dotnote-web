<script setup lang="ts">
import { useHead } from '@unhead/vue'
useHead({ title: 'Page not found · Dotnote' })
</script>

<template>
  <div class="wrap missing">
    <p class="code">Error 404</p>
    <h1>This page isn’t here.</h1>
    <p class="lead">It may have moved. The docs list everything we have.</p>
    <p class="links"><RouterLink to="/docs" class="button">Open the docs</RouterLink><RouterLink to="/" class="soft">Go to the home page</RouterLink></p>
    <p class="popular"><span>Popular:</span><RouterLink to="/docs/install">Install</RouterLink><RouterLink to="/docs/editor">Editor</RouterLink><RouterLink to="/docs/agents">Agents over MCP</RouterLink><RouterLink to="/docs/search">Search</RouterLink></p>
  </div>
</template>

<style scoped>
.missing { padding-block: clamp(64px, 10vw, 120px); }
.code { font-size: 15px; color: var(--ink-soft); }
h1 { margin-top: 12px; font-size: clamp(38px, 7vw, 56px); line-height: 1.04; }
.lead { margin-top: 20px; max-width: 44ch; color: var(--ink-body); }
.links { display: flex; align-items: center; flex-wrap: wrap; gap: 8px 28px; margin-top: 36px; font-size: 18px; }
a:not(.button) { font-weight: 600; }
.soft { color: var(--ink-soft); font-weight: 500; }
.popular { display: flex; flex-wrap: wrap; gap: 8px 28px; margin-top: 72px; padding-top: 20px; border-top: 1px solid var(--ink); font-size: 16px; color: var(--ink-soft); }
</style>
