import vue from '@vitejs/plugin-vue'
import anchor from 'markdown-it-anchor'
import Markdown from 'unplugin-vue-markdown/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    vue({ include: [/\.vue$/, /\.md$/] }),
    Markdown({
      headEnabled: false,
      wrapperClasses: 'prose',
      markdownSetup(md) {
        md.use(anchor, {
          level: [2, 3],
          permalink: anchor.permalink.linkInsideHeader({ symbol: '#', placement: 'before', ariaHidden: true }),
        })
        const table = md.renderer.rules.table_open
        md.renderer.rules.table_open = (...args) => `<div class="table-scroll" tabindex="0">${table?.(...args) ?? '<table>'}`
        md.renderer.rules.table_close = () => '</table></div>'
      },
    }),
  ],
  ssgOptions: { dirStyle: 'nested', formatting: 'none' },
} as Parameters<typeof defineConfig>[0])
