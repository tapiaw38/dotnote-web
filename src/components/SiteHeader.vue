<script setup lang="ts">
import { cloud, repository } from '../data/site'

function toggleTheme() {
  const root = document.documentElement
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark'
  root.dataset.theme = next
  try {
    localStorage.setItem('theme', next)
  } catch {
    return
  }
}
</script>

<template>
  <header>
    <div class="wrap bar">
      <RouterLink to="/" class="brand"><img src="/logo.svg" alt="" width="32" height="32" />Dotnote</RouterLink>
      <nav aria-label="Main">
        <RouterLink to="/docs">Docs</RouterLink>
        <RouterLink to="/docs/install" class="wide">Install</RouterLink>
        <a :href="repository" class="wide">Source</a>
        <a :href="cloud">Sign in</a>
        <button type="button" aria-label="Switch between light and dark theme" @click="toggleTheme">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8" /><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" /></svg>
        </button>
      </nav>
    </div>
  </header>
</template>

<style scoped>
header { position: relative; z-index: 2; }
.bar { display: flex; align-items: center; justify-content: space-between; height: 84px; }
.brand { display: inline-flex; align-items: center; min-height: 44px; gap: 10px; font: 700 23px var(--display); text-decoration: none; }
.brand:hover { color: var(--ink); }
nav { display: flex; align-items: center; gap: clamp(4px, 1.4vw, 16px); font-weight: 550; }
nav a { padding: 10px; white-space: nowrap; text-decoration: none; }
nav a:hover { text-decoration: underline; text-decoration-thickness: 2px; }
button { display: grid; place-items: center; width: 44px; height: 44px; margin-right: -12px; border: 0; background: none; color: inherit; cursor: pointer; }
button:hover { color: var(--violet); }
@media (max-width: 560px) { .wide { display: none; } }
@media (max-width: 360px) {
  .brand { gap: 8px; font-size: 20px; }
  .brand img { width: 28px; height: 28px; }
  nav { gap: 0; }
  nav a { padding-inline: 6px; }
}
</style>
