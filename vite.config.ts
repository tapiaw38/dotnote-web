import { readFileSync, readdirSync } from 'node:fs'
import vue from '@vitejs/plugin-vue'
import anchor from 'markdown-it-anchor'
import Markdown from 'unplugin-vue-markdown/vite'
import { defineConfig } from 'vite'

const slugify = (text: string) => encodeURIComponent(text.trim().toLowerCase().replace(/\s+/g, '-'))

const documents = new URL('./src/docs/', import.meta.url)
const sections = Object.fromEntries(
  readdirSync(documents).map((name) => {
    const text = readFileSync(new URL(name, documents), 'utf8').replace(/^(`{3,})[^\n]*\n[\s\S]*?^\1$/gm, '')
    const titles = [...text.matchAll(/^## (.+)$/gm)].map((match) => match[1])
    return [name.replace(/\.md$/, ''), titles.map((title) => ({ title, id: slugify(title) }))]
  }),
)

export default defineConfig({
  define: { __DOC_SECTIONS__: JSON.stringify(sections) },
  plugins: [
    vue({ include: [/\.vue$/, /\.md$/] }),
    Markdown({
      headEnabled: false,
      wrapperClasses: 'prose',
      markdownSetup(md) {
        md.use(anchor, { level: [2, 3], slugify })
        const table = md.renderer.rules.table_open
        md.renderer.rules.table_open = (...args) => `<div class="table-scroll" tabindex="0">${table?.(...args) ?? '<table>'}`
        md.renderer.rules.table_close = () => '</table></div>'
      },
    }),
  ],
  ssgOptions: { dirStyle: 'nested', formatting: 'none' },
} as Parameters<typeof defineConfig>[0])
