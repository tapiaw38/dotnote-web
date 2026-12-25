<script setup lang="ts">
import { computed, ref } from 'vue'

const props = defineProps<{ label: string; original: string; signs?: boolean; caret?: boolean; readonly?: boolean }>()
const emit = defineEmits<{ edit: [] }>()
const text = defineModel<string>({ required: true })
const layer = ref<HTMLElement | null>(null)

const lines = computed(() => {
  const before = new Map<string, number>()
  for (const line of props.original.split('\n')) before.set(line, (before.get(line) ?? 0) + 1)
  return text.value.split('\n').map((line) => {
    const left = before.get(line) ?? 0
    if (left) before.set(line, left - 1)
    const [, mark = '', rest = line] = /^(#{1,6} |- (?:\[[ x]\] )?)(.*)$/.exec(line) ?? []
    return { mark, rest, heading: mark.startsWith('#'), added: !left && line !== '' }
  })
})
const caretLine = computed(() => lines.value.length - 1)

function onScroll(event: Event) {
  const area = event.target as HTMLTextAreaElement
  if (layer.value) layer.value.style.transform = `translate(${-area.scrollLeft}px, ${-area.scrollTop}px)`
}
</script>

<template>
  <div class="editor" :class="{ signs }">
    <div ref="layer" class="layer" aria-hidden="true">
      <div v-for="(line, index) in lines" :key="index" class="row" :class="{ added: line.added, heading: line.heading }"><span class="mark">{{ line.mark }}</span><span>{{ line.rest }}</span><i v-if="caret && index === caretLine" class="caret"></i></div>
    </div>
    <textarea
      v-model="text" :readonly="readonly" :aria-label="label" wrap="off" spellcheck="false" autocomplete="off" autocapitalize="off"
      @input="emit('edit')" @scroll="onScroll"
    ></textarea>
  </div>
</template>

<style scoped>
.editor { position: relative; overflow: hidden; --left: 18px; }
.signs { --left: 26px; }
.layer, textarea { padding: 16px 18px 16px var(--left); font: 500 16px/28px var(--mono); letter-spacing: 0; font-variant-ligatures: none; white-space: pre; tab-size: 4; }
.layer { position: absolute; inset: 0 auto auto 0; min-width: 100%; }
.row { position: relative; height: 28px; margin: 0 -18px 0 calc(-1 * var(--left)); padding: 0 18px 0 var(--left); }
.row::before { content: ''; position: absolute; inset: 0; z-index: -1; background: var(--a-hit); opacity: 0; transition: opacity .5s; }
.layer { isolation: isolate; }
.added::before { opacity: 1; }
.signs .added::after { content: ''; position: absolute; left: 9px; top: 4px; bottom: 4px; width: 3px; border-radius: 2px; background: #2f9e5b; }
.mark { color: var(--a-task); }
.heading { font-weight: 700; color: var(--a-head); }
.heading .mark { color: var(--a-mark); }
.caret { position: absolute; margin-left: 1px; top: 4px; height: 20px; border-right: 2px solid var(--violet); }
textarea { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; border: 0; border-radius: 0; background: none; color: transparent; caret-color: var(--violet); resize: none; overflow: auto; }
textarea:focus-visible { outline: none; }
textarea::selection { background: rgb(128 99 239 / .32); color: transparent; }
</style>
