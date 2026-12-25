import type { RouteRecordRaw } from 'vue-router'
import { docPages } from './data/site'

const documents = import.meta.glob('./docs/*.md')

export const routes: RouteRecordRaw[] = [
  { path: '/', component: () => import('./pages/HomePage.vue') },
  {
    path: '/docs',
    component: () => import('./layouts/DocsLayout.vue'),
    children: [
      { path: '', component: () => import('./pages/DocsIndex.vue') },
      ...docPages.map((page) => ({
        path: page.slug,
        meta: { slug: page.slug },
        component: documents[`./docs/${page.slug}.md`] as RouteRecordRaw['component'] & (() => Promise<unknown>),
      })),
    ],
  } as RouteRecordRaw,
  { path: '/404', component: () => import('./pages/NotFound.vue') },
  { path: '/:rest(.*)*', component: () => import('./pages/NotFound.vue') },
]
