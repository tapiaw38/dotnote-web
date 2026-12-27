<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import MarkdownArea from './MarkdownArea.vue'
import { useLiveSync } from './liveSync'

const {
  original, note, file, modified, playing, touched, syncing, working, active, author, prompt, answer, requests, reloads,
  vimMessage, trip, noteChanged, fileChanged, focus, ask, play, stop, reset,
} = useLiveSync()

const root = ref<HTMLElement | null>(null)
let observer: IntersectionObserver | undefined

const changedBy = computed(() => {
  if (author.value === 'claude') return 'Changed by Claude'
  if (author.value === 'vim') return 'Edited here'
  return author.value === 'you' ? 'Changed from Dotnote' : ''
})
const status = computed(() => (touched.value && changedBy.value ? `design.md: ${changedBy.value}. The note and the file match.` : ''))

function toggle() {
  if (playing.value) stop()
  else void play()
}

function startOver() {
  stop()
  reset()
}

onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !root.value) return
  observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return
      observer?.disconnect()
      if (!touched.value && !playing.value) void play()
    },
    { threshold: 0.35 },
  )
  observer.observe(root.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div ref="root" class="live mock">
    <div class="panes">
      <section class="pane dotnote" :class="{ active: active === 'you' }" aria-label="Dotnote">
        <p class="bar"><img src="/logo.svg" alt="" width="16" height="16" /><b>Dotnote</b><span class="where">dark-mode › design</span><span class="end">{{ syncing ? 'Syncing…' : 'Synced' }}</span></p>
        <MarkdownArea
          v-model="note" class="area" label="Edit design in Dotnote" :original="original"
          :caret="playing && active === 'you'" @focusin="focus('you')" @edit="noteChanged"
        />
      </section>

      <div class="wire" aria-hidden="true"><i class="line"></i><i v-if="trip" :key="trip.id" class="dot" :class="trip.to"></i></div>

      <div class="repo">
        <section class="pane claude" :class="{ active: active === 'claude' }" aria-label="Claude Code">
          <p class="bar"><b>claude</b><span class="where">in your repository</span></p>
          <div class="talk">
            <p><span class="dim">&gt;</span> {{ prompt }}<i v-if="working && !answer" class="caret"></i></p>
            <p v-if="answer" class="answer"><b>●</b> {{ answer }}</p>
          </div>
          <div class="requests" role="group" aria-label="Ask Claude for an edit">
            <button v-for="request in requests" :key="request.line" type="button" :disabled="request.done || (working && !playing)" @click="ask(request)">{{ request.ask }}</button>
          </div>
        </section>

        <section class="pane vim" :class="{ active: active === 'vim' }" aria-label="Neovim">
          <p class="bar"><b>nvim</b><span class="where">design.md</span><span class="end">{{ changedBy }}</span></p>
          <MarkdownArea v-model="file" class="area" label="Edit design.md in Neovim" :original="original" signs @focusin="focus('vim')" @focusout="active = null" @edit="fileChanged" />
          <p class="statusline"><b>{{ active === 'vim' ? 'INSERT' : 'NORMAL' }}</b><span :key="reloads" :class="{ fresh: reloads }">{{ vimMessage }}</span></p>
        </section>
      </div>
    </div>

    <div class="git">
      <p><span class="dim">$</span> git status --short</p>
      <p v-if="modified" class="changed"><b>M</b> openspec/changes/dark-mode/design.md</p>
      <p v-else class="dim">No changes yet</p>
    </div>
  </div>
  <div class="controls">
    <p>Write in Dotnote or in Neovim, or ask Claude for an edit.</p>
    <button type="button" @click="toggle">{{ playing ? 'Stop the demo' : 'Play the demo' }}</button>
    <button v-if="!playing && (modified || file !== note)" type="button" @click="startOver">Start over</button>
  </div>
  <p class="sr" role="status">{{ status }}</p>
</template>

<style scoped>
p { margin: 0; }
.panes { display: grid; grid-template-columns: minmax(0, 1fr) 72px minmax(0, 1fr); }
.repo { display: grid; grid-template-rows: auto 1fr; gap: 16px; min-width: 0; }
.pane { display: flex; flex-direction: column; min-width: 0; background: var(--a-paper); color: var(--a-ink); border: 1px solid var(--a-line); border-radius: 12px; overflow: hidden; box-shadow: 0 14px 34px rgb(var(--shade) / .12); transition: border-color .25s, box-shadow .25s; }
.pane.active { border-color: var(--violet); box-shadow: 0 0 0 2px color-mix(in srgb, var(--violet) 35%, transparent), 0 14px 34px rgb(var(--shade) / .12); }
.bar { display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 16px; background: var(--a-side); border-bottom: 1px solid var(--a-line); font-size: .9rem; white-space: nowrap; }
.where { color: var(--a-muted); overflow: hidden; text-overflow: ellipsis; }
.end { margin-left: auto; color: var(--a-muted); font-size: .82rem; }
.area { flex: 1; min-height: 340px; }
.vim .area { min-height: 316px; }
.talk { min-height: 78px; padding: 12px 16px 0; font: .86rem/1.9 var(--mono); }
.answer { animation: appear .45s cubic-bezier(.22, 1, .36, 1) both; }
.answer b { color: var(--a-accent); }
.caret { display: inline-block; height: 1.1em; margin-left: 2px; border-right: 2px solid var(--violet); vertical-align: -.2em; }
.requests { display: flex; flex-wrap: wrap; gap: 8px; padding: 4px 16px 14px; }
.requests button { min-height: 44px; padding: 0 14px; border: 0; border-radius: 8px; background: var(--a-accent); color: var(--a-accent-ink); font: 650 .9rem var(--body); cursor: pointer; }
.requests button:hover:not(:disabled) { filter: brightness(1.12); }
.requests button:disabled { background: var(--a-side); color: var(--a-muted); cursor: default; }
.statusline { display: flex; align-items: center; gap: 12px; font: .8rem/2.3 var(--mono); background: var(--a-side); }
.statusline b { padding: 0 12px; background: var(--a-accent); color: var(--a-accent-ink); }
.fresh { animation: appear .45s cubic-bezier(.22, 1, .36, 1) both; }
.wire { position: relative; container-type: size; }
.line { position: absolute; top: 50%; left: 0; right: 0; border-top: 2px solid color-mix(in srgb, var(--violet) 45%, var(--wash)); }
.dot { position: absolute; left: -8px; top: calc(50% - 7px); width: 16px; height: 16px; border-radius: 50%; background: radial-gradient(circle at 32% 28%, #d9d4ff, #8063ef 60%, #6745d6); box-shadow: 0 0 0 6px rgb(128 99 239 / .22); animation: across .65s cubic-bezier(.6, 0, .25, 1) both; }
.dot.note { animation-direction: reverse; }
.git { margin-top: 16px; padding: 14px 18px; min-height: 82px; border: 1px solid var(--a-line); border-radius: 12px; background: var(--a-paper); color: var(--a-ink); font: .86rem/1.9 var(--mono); }
.dim { color: var(--a-muted); }
.changed { overflow-wrap: anywhere; animation: appear .45s cubic-bezier(.22, 1, .36, 1) both; }
.changed b { color: var(--a-task); }
.controls { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; margin-top: 16px; }
.controls p { margin-right: 6px; color: var(--ink-soft); }
.controls button { min-height: 44px; padding: 0 18px; border: 1px solid var(--line); border-radius: 99px; background: var(--paper); color: var(--violet); font: 600 1rem var(--body); cursor: pointer; }
.controls button:hover { border-color: var(--violet); }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
@keyframes across { from { transform: none; } to { transform: translateX(100cqw); } }
@keyframes down { from { transform: none; } to { transform: translateY(100cqh); } }
@keyframes appear { from { opacity: 0; transform: translateX(-10px); } to { opacity: 1; transform: none; } }
@media (max-width: 760px) {
  .panes { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto 52px auto; }
  .line { inset: 0 auto 0 50%; border: 0; border-left: 2px solid color-mix(in srgb, var(--violet) 45%, var(--wash)); }
  .dot { left: calc(50% - 7px); top: -8px; animation-name: down; }
  .area { min-height: 316px; }
}
@media (prefers-reduced-motion: reduce) { .dot, .changed, .answer, .fresh { animation: none; } .pane { transition: none; } }
</style>
