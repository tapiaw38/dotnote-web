<script setup lang="ts">
import { docGroups } from '../data/site'
</script>

<template>
  <div class="prose">
    <h1>Documentation</h1>
    <p>New to Dotnote? <RouterLink to="/docs/install">Install it</RouterLink>, then learn how to <RouterLink to="/docs/organize">organize your notes</RouterLink>.</p>
    <template v-for="group in docGroups" :key="group.title">
      <h2 :id="group.title.toLowerCase()">{{ group.title }}</h2>
      <div class="pages">
        <RouterLink v-for="page in group.pages" :key="page.slug" :to="`/docs/${page.slug}`">
          <strong>{{ page.title }}</strong><span>{{ page.summary }}</span>
        </RouterLink>
      </div>
    </template>
  </div>
</template>

<style scoped>
.pages { border: 1px solid var(--line); border-radius: 12px; overflow: hidden; }
.pages a { display: block; padding: 14px 20px; text-decoration: none; }
.pages a + a { border-top: 1px solid var(--line); }
.pages a:hover { background: var(--wash); }
.pages a:hover strong { text-decoration: underline; text-underline-offset: 4px; text-decoration-thickness: 1px; }
.pages a:focus-visible { outline-offset: -3px; }
strong { display: block; font-weight: 650; color: var(--violet); }
span { color: var(--ink-body); }
</style>
