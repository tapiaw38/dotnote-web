import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/hanken-grotesk'
import '@fontsource-variable/jetbrains-mono'
import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import { routes } from './routes'
import './styles/base.css'
import './styles/prose.css'

export const createApp = ViteSSG(App, {
  routes,
  base: import.meta.env.BASE_URL,
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, top: 24 }
    return to.path === from.path ? undefined : { top: 0 }
  },
})
