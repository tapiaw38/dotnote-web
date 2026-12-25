<script setup lang="ts">
import { repository } from '../data/site'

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
  <header class="site-header">
    <div class="wrap bar">
      <RouterLink to="/" class="brand"><img src="/logo.svg" alt="" width="30" height="30" />Dotnote</RouterLink>
      <nav aria-label="Main">
        <RouterLink to="/docs">Docs</RouterLink>
        <RouterLink to="/docs/install" class="wide">Install</RouterLink>
        <a :href="repository">GitHub</a>
        <button type="button" class="theme" aria-label="Switch between light and dark theme" @click="toggleTheme">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8" />
            <path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" />
          </svg>
        </button>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.site-header { position: sticky; top: 0; z-index: 20; background: var(--paper); border-bottom: 1px solid var(--line); }
.bar { display: flex; align-items: center; justify-content: space-between; height: 64px; }
.brand { display: inline-flex; align-items: center; gap: 9px; font: 700 1.2rem var(--display); color: var(--ink); text-decoration: none; }
nav { display: flex; align-items: center; gap: clamp(2px, 1vw, 10px); }
nav a { padding: 10px; color: var(--ink-soft); text-decoration: none; font-weight: 550; border-radius: 8px; }
nav a:hover, nav a.router-link-exact-active { color: var(--violet); }
.theme { display: grid; place-items: center; width: 44px; height: 44px; border: 0; border-radius: 50%; background: none; color: var(--ink-soft); cursor: pointer; }
.theme:hover { color: var(--violet); background: var(--wash); }
@media (max-width: 460px) { .wide { display: none; } }
</style>
