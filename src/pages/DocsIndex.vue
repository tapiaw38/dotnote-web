<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { docGroups } from '../data/site'
useHead({
  title: 'Documentation · Dotnote',
  meta: [{ name: 'description', content: 'How to install Dotnote, write and organize notes, sync folders and connect agents.' }],
})
</script>

<template>
  <div>
    <h1>Documentation</h1>
    <p class="lead">New here? <RouterLink to="/docs/install">Install Dotnote</RouterLink>, then read how to <RouterLink to="/docs/organize">organize notes</RouterLink>.</p>
    <section v-for="group in docGroups" :key="group.title">
      <h2>{{ group.title }}</h2>
      <ul>
        <li v-for="page in group.pages" :key="page.slug">
          <RouterLink :to="`/docs/${page.slug}`">{{ page.title }}</RouterLink>
          <span>{{ page.summary }}</span>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
h1 { font-size: clamp(2.1rem, 5vw, 2.9rem); letter-spacing: -.02em; }
.lead { font-size: 1.2rem; color: var(--ink-soft); margin: 14px 0 0; }
h2 { font-size: 1.35rem; margin: 44px 0 6px; }
ul { list-style: none; margin: 0; padding: 0; }
li { display: grid; grid-template-columns: 230px 1fr; gap: 4px 24px; padding: 13px 0; border-bottom: 1px solid var(--line); }
li a { font-weight: 650; }
li span { color: var(--ink-soft); }
@media (max-width: 640px) { li { grid-template-columns: 1fr; } }
</style>
