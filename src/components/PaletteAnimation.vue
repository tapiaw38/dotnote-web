<template>
  <div class="demo">
    <div class="palette mock" role="img" aria-label="Animation: typing “run” in Quick Open lists matching commands, notes, notebooks and to-dos. The note Staging runbook is chosen.">
      <div aria-hidden="true">
        <p class="heading">Search and run commands</p>
        <p class="field"><span class="placeholder">Search commands, notes, notebooks, tags, or…</span><span class="typed"><span class="txt">run</span><span class="caret"></span></span></p>
        <div class="results">
          <div class="selection"></div>
          <p class="group g1">Commands</p>
          <div class="row g1"><span>Pin or unpin</span><em>Command</em></div>
          <div class="row g1"><span>Previous note</span><em>Command</em></div>
          <p class="group g2">Notes</p>
          <div class="row g2"><span>Staging runbook<small>Runbooks</small></span><em>Note</em></div>
          <p class="group g3">Notebooks</p>
          <div class="row g3"><span>Runbooks<small>Gateway › Runbooks</small></span><em>Notebook</em></div>
          <p class="group g4">To-dos</p>
          <div class="row g4"><span>Return `Retry-After` on 429<small>Open · line 19</small></span><em>To-do</em></div>
        </div>
        <p class="hint"><span><kbd class="arrow">↓</kbd> Navigate</span><span><kbd class="enter">Enter</kbd> Open</span><span><kbd>Esc</kbd> Close</span></p>
      </div>
    </div>
    <label class="pause"><input type="checkbox" />Pause animation</label>
  </div>
</template>

<style scoped>
.demo { --t: 9s; --ease: cubic-bezier(.22, 1, .36, 1); }
p { margin: 0; }
.palette { padding: 20px; background: var(--a-paper); color: var(--a-ink); border: 1px solid var(--a-line); border-radius: 14px; box-shadow: 0 18px 40px rgb(var(--shade) / .14); }
.heading { font-weight: 700; font-size: 1.15rem; }
.field { position: relative; height: 44px; margin: 14px 0 6px; padding: 0 12px; border: 2px solid var(--a-ring); border-radius: 7px; background: var(--a-surface); line-height: 40px; overflow: hidden; white-space: nowrap; }
.placeholder { position: absolute; max-width: calc(100% - 24px); overflow: hidden; text-overflow: ellipsis; color: var(--a-muted); opacity: 0; }
.typed { position: relative; display: inline-block; }
.txt { display: inline-block; }
.caret { position: absolute; inset: 9px -2px 9px 0; border-right: 2px solid var(--violet); }
.results { position: relative; height: 324px; }
.group { height: 26px; padding: 7px 10px 0; font-size: .72rem; line-height: 1.3; letter-spacing: .06em; text-transform: uppercase; color: var(--a-muted); }
.row { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 12px; height: 44px; padding: 0 10px; }
.row span { min-width: 0; line-height: 1.25; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
small { display: block; font-size: .78rem; color: var(--a-muted); }
em { flex: none; font-style: normal; font-size: .8rem; color: var(--a-muted); }
.selection { position: absolute; inset: 26px 0 auto; height: 44px; border-radius: 6px; background: var(--a-on); transform: translateY(114px); }
.hint { display: flex; flex-wrap: wrap; gap: 6px 18px; padding-top: 12px; margin-top: 8px; border-top: 1px solid var(--a-line); font-size: .85rem; color: var(--a-muted); }
kbd { display: inline-block; padding: 1px 7px; border: 1px solid var(--a-line); border-radius: 5px; background: var(--a-surface); color: var(--a-ink); }

@media (prefers-reduced-motion: no-preference) {
  .demo:has(.pause input:checked) * { animation-play-state: paused !important; }
  .placeholder, .txt, .caret, .group, .row, .selection, .arrow, .enter { animation: var(--t) linear infinite; }
  .placeholder { animation-name: placeholder; }
  .txt { animation-name: wipe; }
  .caret { animation-name: caret; }
  .g1 { animation-name: g1; }
  .g2 { animation-name: g2; }
  .g3 { animation-name: g3; }
  .g4 { animation-name: g4; }
  .selection { animation-name: select; }
  .arrow { animation-name: arrow; }
  .enter { animation-name: enter; }
}
@keyframes placeholder { 0%, 7% { opacity: 1; } 9%, 95% { opacity: 0; } 99%, 100% { opacity: 1; } }
@keyframes wipe { 0%, 8% { clip-path: inset(0 100% 0 0); opacity: 1; } 18%, 92% { clip-path: inset(0); opacity: 1; } 95% { clip-path: inset(0); opacity: 0; } 95.1%, 100% { clip-path: inset(0 100% 0 0); opacity: 0; } }
@keyframes caret { 0%, 8% { transform: translateX(calc(-100% + 2px)); opacity: 1; } 18%, 92% { transform: none; opacity: 1; } 95% { transform: none; opacity: 0; } 95.1% { transform: translateX(calc(-100% + 2px)); opacity: 0; } 99%, 100% { transform: translateX(calc(-100% + 2px)); opacity: 1; } }
@keyframes g1 { 0%, 14% { opacity: 0; transform: translateY(10px); animation-timing-function: var(--ease); } 21%, 91% { opacity: 1; transform: none; } 95%, 100% { opacity: 0; transform: none; } }
@keyframes g2 { 0%, 16% { opacity: 0; transform: translateY(10px); animation-timing-function: var(--ease); } 23%, 91% { opacity: 1; transform: none; } 95%, 100% { opacity: 0; transform: none; } }
@keyframes g3 { 0%, 18% { opacity: 0; transform: translateY(10px); animation-timing-function: var(--ease); } 25%, 91% { opacity: 1; transform: none; } 95%, 100% { opacity: 0; transform: none; } }
@keyframes g4 { 0%, 20% { opacity: 0; transform: translateY(10px); animation-timing-function: var(--ease); } 27%, 91% { opacity: 1; transform: none; } 95%, 100% { opacity: 0; transform: none; } }
@keyframes select {
  0%, 16% { opacity: 0; transform: none; }
  22%, 38% { opacity: 1; transform: none; animation-timing-function: var(--ease); }
  43%, 50% { opacity: 1; transform: translateY(44px); animation-timing-function: var(--ease); }
  56%, 72% { opacity: 1; transform: translateY(114px); animation-timing-function: ease-out; }
  74% { opacity: 1; transform: translateY(114px) scale(.975); animation-timing-function: var(--ease); }
  79%, 91% { opacity: 1; transform: translateY(114px); }
  95%, 100% { opacity: 0; transform: translateY(114px); }
}
@keyframes arrow { 0%, 36.5% { transform: none; } 38% { transform: translateY(3px); } 40.5%, 48.5% { transform: none; } 50% { transform: translateY(3px); } 52.5%, 100% { transform: none; } }
@keyframes enter { 0%, 70.5% { transform: none; } 72.5% { transform: translateY(3px); } 76%, 100% { transform: none; } }
</style>
