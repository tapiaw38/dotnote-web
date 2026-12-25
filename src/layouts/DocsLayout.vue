<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { docGroups, docPages } from '../data/site'

const route = useRoute()
const menu = ref<HTMLDetailsElement | null>(null)
const index = computed(() => docPages.findIndex((page) => page.slug === route.meta.slug))
const page = computed(() => docPages[index.value])
const previous = computed(() => (index.value > 0 ? docPages[index.value - 1] : undefined))
const next = computed(() => (index.value >= 0 ? docPages[index.value + 1] : undefined))

useHead({
  title: () => (page.value ? `${page.value.title} · Dotnote docs` : undefined),
  meta: [{ name: 'description', content: () => page.value?.summary }],
})

watch(() => route.path, () => menu.value?.removeAttribute('open'))
</script>

<template>
  <div class="wrap docs">
    <aside>
      <details ref="menu" class="menu">
        <summary>{{ page?.title ?? 'All pages' }}</summary>
        <nav aria-label="Documentation pages">
          <div v-for="group in docGroups" :key="group.title">
            <p>{{ group.title }}</p>
            <RouterLink v-for="item in group.pages" :key="item.slug" :to="`/docs/${item.slug}`">{{ item.title }}</RouterLink>
          </div>
        </nav>
      </details>
      <nav class="side" aria-label="Documentation">
        <div v-for="group in docGroups" :key="group.title">
          <p>{{ group.title }}</p>
          <RouterLink v-for="item in group.pages" :key="item.slug" :to="`/docs/${item.slug}`">{{ item.title }}</RouterLink>
        </div>
      </nav>
    </aside>
    <article>
      <RouterView />
      <nav v-if="previous || next" class="pager" aria-label="Previous and next page">
        <RouterLink v-if="previous" :to="`/docs/${previous.slug}`"><small>Previous</small>{{ previous.title }}</RouterLink>
        <RouterLink v-if="next" class="next" :to="`/docs/${next.slug}`"><small>Next</small>{{ next.title }}</RouterLink>
      </nav>
    </article>
  </div>
</template>

<style scoped>
.docs { display: grid; grid-template-columns: 220px minmax(0, 1fr); gap: 72px; padding-block: 56px 96px; }
.side { margin-left: -12px; padding-left: 12px; position: sticky; top: 96px; max-height: calc(100vh - 120px); overflow-y: auto; }
aside p { margin: 0 0 4px; font: 700 1rem var(--display); }
aside div { margin-bottom: 24px; }
aside a { display: block; padding: 5px 12px; margin-left: -12px; border-radius: 8px; color: var(--ink-soft); text-decoration: none; }
aside a:hover { color: var(--violet); }
aside a.router-link-exact-active { background: var(--wash); color: var(--violet); font-weight: 650; }
.menu { display: none; }
.pager { display: flex; gap: 16px; max-width: 70ch; margin-top: 64px; padding-top: 24px; border-top: 1px solid var(--line); }
.pager a { font-weight: 650; text-decoration: none; }
.pager a:hover { text-decoration: underline; }
.pager small { display: block; font-weight: 400; color: var(--ink-soft); }
.next { margin-left: auto; text-align: right; }
@media (max-width: 860px) {
  .docs { grid-template-columns: minmax(0, 1fr); gap: 28px; padding-top: 24px; }
  .side { display: none; }
  .menu { display: block; border: 1px solid var(--line); border-radius: 10px; }
  .menu summary { padding: 12px 16px; font-weight: 650; cursor: pointer; }
  .menu nav { padding: 8px 28px 0; }
  .menu a { padding-block: 9px; }
}
</style>
