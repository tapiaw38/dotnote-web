/// <reference types="vite/client" />
declare module '*.md' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent
  export default component
}

declare const __DOC_SECTIONS__: Record<string, { title: string; id: string }[]>
