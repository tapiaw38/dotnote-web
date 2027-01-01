<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import DocsNav from '../components/DocsNav.vue'
import { docGroups, docPages } from '../data/site'

const route = useRoute()
const menu = ref<HTMLDetailsElement | null>(null)
const index = computed(() => docPages.findIndex((page) => page.slug === route.meta.slug))
const page = computed(() => docPages.at(index.value < 0 ? docPages.length : index.value))
const group = computed(() => docGroups.find((item) => item.pages.some((entry) => entry === page.value)))
const sections = computed(() =>
  page.value
    ? (__DOC_SECTIONS__[page.value.slug] ?? [])
    : docGroups.map((item) => ({ title: item.title, id: item.title.toLowerCase() })),
)
const previous = computed(() => docPages[index.value - 1])
const next = computed(() => docPages[index.value + 1])

useHead({
  title: () => (page.value ? `${page.value.title} · Dotnote docs` : 'Documentation · Dotnote'),
  meta: [{ name: 'description', content: () => page.value?.summary ?? 'How to install Dotnote, write and organize notes, sync folders and connect agents.' }],
})

watch(() => route.path, () => menu.value?.removeAttribute('open'))
</script>

<template>
  <div class="wrap docs">
    <aside class="side"><DocsNav label="Documentation" /></aside>
    <details ref="menu" class="menu"><summary>All documentation</summary><DocsNav label="Documentation menu" /></details>
    <article>
      <p v-if="page" class="crumbs"><RouterLink to="/docs">Docs</RouterLink> / {{ group?.title }} / {{ page.title }}</p>
      <p v-else class="crumbs">Docs</p>
      <RouterView />
      <nav class="pager" aria-label="Previous and next page">
        <RouterLink v-if="previous" class="soft" :to="`/docs/${previous.slug}`">Previous: {{ previous.title }}</RouterLink>
        <RouterLink v-if="next" class="next" :to="`/docs/${next.slug}`">Next: {{ next.title }}</RouterLink>
      </nav>
    </article>
    <aside class="toc">
      <nav v-if="sections.length" aria-label="On this page">
        <p>On this page</p>
        <a v-for="section in sections" :key="section.id" :href="`#${section.id}`">{{ section.title }}</a>
      </nav>
    </aside>
  </div>
</template>

<style scoped>
.docs { display: grid; grid-template-columns: 210px minmax(0, 1fr) 180px; gap: 56px; align-items: start; padding-block: 32px 96px; }
.side { margin-inline: -12px; padding-inline: 12px; }
.side, .toc { position: sticky; top: 24px; max-height: calc(100vh - 48px); overflow-y: auto; }
.menu { display: none; }
.crumbs { margin-bottom: 14px; font-size: 14px; color: var(--ink-soft); }
.crumbs a { color: inherit; text-decoration: none; }
.crumbs a:hover { text-decoration: underline; }
.toc { font-size: 14px; }
.toc p { margin-bottom: 6px; font: 700 15px var(--display); }
.toc a { display: block; padding: 3px 0; color: var(--ink-soft); text-decoration: none; }
.toc a:hover { color: var(--violet); text-decoration: underline; }
.pager { display: flex; flex-wrap: wrap; gap: 0 28px; margin-top: 72px; padding-top: 20px; border-top: 1px solid var(--line); font-size: 16px; }
.pager a { display: inline-flex; align-items: center; min-height: 44px; font-weight: 650; color: var(--violet); }
.pager .soft { font-weight: 500; color: var(--ink-soft); }
.next { margin-left: auto; }
@media (max-width: 1020px) { .docs { grid-template-columns: 190px minmax(0, 1fr); gap: 48px; } .toc { display: none; } }
@media (max-width: 760px) {
  .docs { grid-template-columns: minmax(0, 1fr); gap: 28px; padding-top: 8px; }
  .side { display: none; }
  .menu { display: block; border-block: 1px solid var(--rule); }
  .menu summary { padding: 12px 0; font-weight: 600; font-size: 16px; cursor: pointer; }
  .menu nav { padding-bottom: 20px; }
}
</style>
