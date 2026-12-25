<script setup lang="ts">
import { docGroups } from '../data/site'
defineProps<{ label: string }>()
</script>

<template>
  <nav :aria-label="label">
    <RouterLink class="overview" to="/docs">Overview</RouterLink>
    <div v-for="group in docGroups" :key="group.title">
      <p>{{ group.title }}</p>
      <RouterLink v-for="item in group.pages" :key="item.slug" :to="`/docs/${item.slug}`">{{ item.title }}</RouterLink>
    </div>
  </nav>
</template>

<style scoped>
nav { font-size: 15px; }
div { margin-top: 24px; }
p { margin-bottom: 4px; font: 700 16px var(--display); color: var(--ink); }
a { display: block; margin-inline: -12px; padding: 5px 12px; border-radius: 8px; color: var(--ink-soft); text-decoration: none; }
a:hover { color: var(--violet); }
.router-link-exact-active { background: var(--wash); color: var(--violet); font-weight: 650; }
@media (max-width: 760px) { a { padding-block: 9px; } }
</style>
