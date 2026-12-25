<template>
  <div class="spec">
    <div
      class="board mock"
      role="img"
      aria-label="Animation: the Markdown files of an OpenSpec change become notes in Dotnote, a finished task goes back to tasks.md, and after the change is archived the agent asks to move the link to the new folder."
    >
      <div aria-hidden="true">
        <p class="path"><span>openspec/changes/</span><span class="swap"><span class="before">dark-mode</span><span class="after">archive/2026-12-24-dark-mode</span></span></p>
        <div class="columns">
          <p class="name">Repository</p>
          <p class="state"><span class="paused">Paused</span><span class="synced">Synced</span></p>
          <p class="name">Notebook</p>

          <template v-for="(row, index) in rows" :key="row.file">
            <p class="file" :style="{ '--i': index }">{{ row.file }}<b v-if="row.tasks" class="count"><i class="old">1/3</i><i class="new n-file">3/3</i></b></p>
            <p class="wire" :class="{ back: row.tasks }" :style="{ '--i': index }"><i class="line"></i><i class="ride go"><i></i></i><i v-if="row.tasks" class="ride return"><i></i></i><i class="ride again"><i></i></i></p>
            <p class="note" :style="{ '--i': index }"><span class="arrive">{{ row.note }}<b v-if="row.tasks" class="count"><i class="old">1/3</i><i class="new n-note">3/3</i></b></span></p>
          </template>
        </div>
        <div class="log">
          <p class="m1"><b>propose_link_folder</b><span>You approve the link</span></p>
          <p class="m2"><b>propose_set_task_checked</b><span>You accept the finished tasks</span></p>
          <p class="m3"><b>propose_link_folder</b><span>Folder moved, 4 of 4 files found</span></p>
        </div>
      </div>
    </div>
    <label class="pause"><input type="checkbox" />Pause animation</label>
  </div>
</template>

<script setup lang="ts">
const rows = [
  { file: 'proposal.md', note: 'proposal', tasks: false },
  { file: 'design.md', note: 'design', tasks: false },
  { file: 'tasks.md', note: 'tasks', tasks: true },
  { file: 'specs/ui/spec.md', note: 'specs › ui › spec', tasks: false },
]
</script>

<style scoped>
.spec { --t: 17s; --ease: cubic-bezier(.22, 1, .36, 1); --travel: cubic-bezier(.6, 0, .25, 1); }
p { margin: 0; }
i { font-style: normal; }
.board { background: var(--a-paper); color: var(--a-ink); border: 1px solid var(--a-line); border-radius: 14px; overflow: hidden; box-shadow: 0 18px 40px rgb(var(--shade) / .14); }
.path { display: flex; padding: 13px 18px; background: var(--a-side); border-bottom: 1px solid var(--a-line); font: .84rem var(--mono); white-space: nowrap; overflow: hidden; }
.path > span:first-child { color: var(--a-muted); }
.swap { display: grid; font-weight: 700; }
.swap > * { grid-area: 1 / 1; }
.before, .paused, .old { opacity: 0; }
.columns { display: grid; grid-template-columns: minmax(0, 1fr) clamp(64px, 16%, 110px) minmax(0, 1fr); padding: 14px 18px 10px; }
.name { font-weight: 700; height: 34px; }
.name:nth-of-type(3) { padding-left: 12px; }
.state { display: grid; justify-items: center; align-content: start; font-size: .8rem; font-weight: 650; }
.state span { grid-area: 1 / 1; padding: 2px 10px; border-radius: 99px; }
.synced { background: var(--a-hit); }
.paused { background: color-mix(in srgb, #e5a400 30%, var(--a-paper)); }
.file, .note, .wire { display: flex; align-items: center; height: 44px; border-top: 1px solid var(--a-line); }
.file, .note { font-size: .88rem; white-space: nowrap; overflow: hidden; }
.file { font-family: var(--mono); font-size: .8rem; }
.note { padding-left: 12px; }
.arrive { font-weight: 600; }
.count { display: inline-grid; margin-left: 10px; font: 600 .8rem var(--mono); color: var(--a-task); }
.count i { grid-area: 1 / 1; }
.wire { position: relative; overflow: hidden; }
.line { position: absolute; inset: 50% 0 auto; border-top: 2px solid color-mix(in srgb, var(--violet) 45%, var(--a-paper)); }
.ride { position: absolute; inset: 0; opacity: 0; }
.ride i { position: absolute; left: -6px; top: 50%; width: 12px; height: 12px; margin-top: -5px; border-radius: 50%; background: radial-gradient(circle at 32% 28%, #d9d4ff, #8063ef 60%, #6745d6); }
.log { display: grid; padding: 13px 18px; border-top: 1px solid var(--a-line); background: var(--a-side); }
.log p { grid-area: 1 / 1; display: flex; flex-wrap: wrap; gap: 0 14px; font-size: .88rem; color: var(--a-muted); }
.log b { font: 700 .84rem/1.7 var(--mono); color: var(--a-accent); }
.log .m1, .log .m2 { opacity: 0; }
@media (max-width: 520px) {
  .path, .file { font-size: .68rem; }
  .columns { padding-inline: 12px; }
  .path, .log { padding-inline: 12px; }
  .note { font-size: .78rem; }
  .count { margin-left: 6px; font-size: .7rem; }
  .log p { flex-direction: column; }
}
@media (max-width: 360px) {
  .columns { grid-template-columns: minmax(0, 1fr) 36px minmax(0, 1fr); padding-inline: 10px; }
  .note, .name:nth-of-type(3) { padding-left: 6px; }
  .state { justify-content: center; font-size: .68rem; }
  .state span { padding-inline: 6px; }
  .path { flex-wrap: wrap; padding-inline: 10px; }
}

@media (prefers-reduced-motion: no-preference) {
  .spec:has(.pause input:checked) * { animation-play-state: paused !important; }
  .before, .after, .paused, .synced, .arrive, .old, .new, .line, .ride, .log p { animation: var(--t) linear infinite both; }
  .arrive { animation-name: arrive; animation-delay: calc(var(--i) * .16s); }
  .go { animation-name: go; animation-delay: calc(var(--i) * .16s); }
  .return { animation-name: return; }
  .again { animation-name: again; animation-delay: calc(var(--i) * .1s); }
  .line { animation-name: line; }
  .note .old { animation-name: old-note; }
  .n-note { animation-name: new-note; }
  .file .old { animation-name: old-file; }
  .n-file { animation-name: new-file; }
  .before { animation-name: before; }
  .after { animation-name: after; }
  .paused { animation-name: paused; }
  .synced { animation-name: synced; }
  .log .m1 { animation-name: m1; }
  .log .m2 { animation-name: m2; }
  .log .m3 { animation-name: m3; }
}
@keyframes m1 { 0%, 1% { opacity: 0; transform: translateY(8px); animation-timing-function: var(--ease); } 5%, 26% { opacity: 1; transform: none; animation-timing-function: ease-in; } 28.5%, 100% { opacity: 0; transform: translateY(-8px); } }
@keyframes m2 { 0%, 28.5% { opacity: 0; transform: translateY(8px); animation-timing-function: var(--ease); } 32%, 50% { opacity: 1; transform: none; animation-timing-function: ease-in; } 52.5%, 100% { opacity: 0; transform: translateY(-8px); } }
@keyframes m3 { 0%, 60% { opacity: 0; transform: translateY(8px); animation-timing-function: var(--ease); } 64%, 95% { opacity: 1; transform: none; } 98.5%, 100% { opacity: 0; transform: none; } }
@keyframes line { 0%, 5% { opacity: 1; transform: scaleX(0); animation-timing-function: var(--travel); } 10%, 53% { opacity: 1; transform: scaleX(1); } 57%, 69% { opacity: .15; transform: scaleX(1); } 73%, 95% { opacity: 1; transform: scaleX(1); } 98.5%, 100% { opacity: 0; transform: scaleX(1); } }
@keyframes go { 0%, 7% { opacity: 0; transform: none; } 8% { opacity: 1; transform: none; animation-timing-function: var(--travel); } 14% { opacity: 1; transform: translateX(100%); } 15%, 100% { opacity: 0; transform: translateX(100%); } }
@keyframes return { 0%, 36% { opacity: 0; transform: translateX(100%); } 37% { opacity: 1; transform: translateX(100%); animation-timing-function: var(--travel); } 43% { opacity: 1; transform: none; } 44%, 100% { opacity: 0; transform: none; } }
@keyframes again { 0%, 70% { opacity: 0; transform: none; } 71% { opacity: 1; transform: none; animation-timing-function: var(--travel); } 77% { opacity: 1; transform: translateX(100%); } 78%, 100% { opacity: 0; transform: translateX(100%); } }
@keyframes arrive { 0%, 12.5% { opacity: 0; transform: translateX(-10px); animation-timing-function: var(--ease); } 17%, 93% { opacity: 1; transform: none; } 96%, 100% { opacity: 0; transform: none; } }
@keyframes old-note { 0%, 33% { opacity: 1; } 35%, 100% { opacity: 0; } }
@keyframes new-note { 0%, 33% { opacity: 0; } 35%, 100% { opacity: 1; } }
@keyframes old-file { 0%, 42.5% { opacity: 1; } 44.5%, 97% { opacity: 0; } 100% { opacity: 1; } }
@keyframes new-file { 0%, 42.5% { opacity: 0; } 44.5%, 97% { opacity: 1; } 100% { opacity: 0; } }
@keyframes before { 0%, 52% { opacity: 1; transform: none; animation-timing-function: ease-in; } 54.5% { opacity: 0; transform: translateY(-10px); } 97% { opacity: 0; transform: none; } 100% { opacity: 1; transform: none; } }
@keyframes after { 0%, 54% { opacity: 0; transform: translateY(10px); animation-timing-function: var(--ease); } 58%, 95% { opacity: 1; transform: none; } 97.5%, 100% { opacity: 0; transform: none; } }
@keyframes paused { 0%, 54% { opacity: 0; } 57%, 69% { opacity: 1; } 72%, 100% { opacity: 0; } }
@keyframes synced { 0%, 14% { opacity: 0; } 18%, 53% { opacity: 1; } 56%, 71% { opacity: 0; } 75%, 95% { opacity: 1; } 98.5%, 100% { opacity: 0; } }
</style>
