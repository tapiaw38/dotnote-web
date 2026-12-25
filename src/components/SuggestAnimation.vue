<template>
  <div class="suggest">
    <div class="paper mock" role="img" aria-label="Animation: while you type a sentence, Dotnote shows a grey continuation. Pressing Tab accepts it. A new line gets its own suggestion.">
      <div aria-hidden="true">
        <p class="title">Rate limiting</p>
        <div class="code">
          <p><i class="hash">##</i> <i class="h">Behaviour</i></p>
          <p class="line"><span class="type a"><span class="txt">Over the limit, </span><span class="caret"></span></span><span class="ghost ga">return 429 with Retry-After.<span class="done">return 429 with Retry-After.</span><wbr><kbd>Tab</kbd></span></p>
          <p class="line"><span class="rest"></span><span class="ghost gb">The header holds the seconds to wait.<span class="done">The header holds the seconds to wait.</span><wbr><kbd>Tab</kbd></span></p>
        </div>
        <p class="keys"><kbd class="tab">Tab</kbd>Accept<kbd>Esc</kbd>Dismiss</p>
      </div>
    </div>
    <label class="pause"><input type="checkbox" />Pause animation</label>
  </div>
</template>

<style scoped>
.suggest { --t: 11s; --ease: cubic-bezier(.22, 1, .36, 1); }
p { margin: 0; }
i { font-style: normal; }
.paper { container-type: inline-size; padding: 24px 26px; background: var(--a-paper); color: var(--a-ink); border: 1px solid var(--a-line); border-radius: 14px; box-shadow: 0 18px 40px rgb(var(--shade) / .14); }
.title { font: 600 1.3rem var(--body); }
.code { margin: 14px 0 34px; font: 500 min(1rem, max(12px, 3.1cqw))/2.2 var(--mono); }
.hash { color: var(--a-mark); font-weight: 700; }
.h { color: var(--a-head); font-weight: 700; }
.line { white-space: pre; }
.type { position: relative; display: inline-block; }
.txt { display: inline-block; }
.caret { position: absolute; inset: .45em 0; border-right: 2px solid var(--violet); opacity: 0; }
.rest { position: absolute; height: 1.3em; margin-top: .45em; border-right: 2px solid var(--violet); opacity: 0; }
.ghost { position: relative; display: inline-block; color: var(--a-muted); }
.done { position: absolute; left: 0; top: 0; color: var(--a-ink); background: var(--a-paper); }
.ghost kbd { margin-left: 8px; font: 600 .8em var(--body); opacity: 0; }
.keys { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding-top: 14px; border-top: 1px solid var(--a-line); font-size: .9rem; color: var(--a-muted); }
.keys kbd { padding: 2px 10px; border: 1px solid var(--a-line); border-bottom-width: 3px; border-radius: 6px; background: var(--a-surface); color: var(--a-ink); }
.keys kbd + kbd, .keys kbd:nth-of-type(2) { margin-left: 14px; }

@container (max-width: 390px) {
  .code { line-height: 1.9; }
  .line { white-space: pre-wrap; text-wrap: wrap; }
  .ghost { display: block; }
  .done { right: 0; }
}
@media (max-width: 420px) { .paper { padding: 20px 14px; } }
@media (max-width: 360px) {
  .keys { gap: 6px; font-size: .85rem; }
  .keys kbd { padding-inline: 7px; }
  .keys kbd + kbd, .keys kbd:nth-of-type(2) { margin-left: 6px; }
}

@media (prefers-reduced-motion: no-preference) {
  .suggest:has(.pause input:checked) * { animation-play-state: paused !important; }
  .code, .txt, .caret, .rest, .ghost, .done, .ghost kbd, .tab { animation: var(--t) linear infinite; }
  .code { animation-name: page; }
  .txt { animation-name: wipe; }
  .caret { animation-name: caret; }
  .rest { animation-name: rest; }
  .ga { animation-name: ghost-a; }
  .gb { animation-name: ghost-b; }
  .ga .done { animation-name: done-a; }
  .gb .done { animation-name: done-b; }
  .ga kbd { animation-name: hint-a; }
  .gb kbd { animation-name: hint-b; }
  .tab { animation-name: tab; }
}
@keyframes page { 0%, 95% { opacity: 1; } 98.5%, 100% { opacity: 0; } }
@keyframes wipe { 0%, 4% { clip-path: inset(0 100% 0 0); } 21%, 100% { clip-path: inset(0); } }
@keyframes caret { 0%, 4% { transform: translateX(-100%); opacity: 1; } 21%, 41% { transform: none; opacity: 1; } 42%, 100% { transform: none; opacity: 0; } }
@keyframes rest { 0%, 52% { opacity: 0; } 53%, 71% { opacity: 1; } 72%, 100% { opacity: 0; } }
@keyframes ghost-a { 0%, 26% { opacity: 0; animation-timing-function: ease-out; } 30%, 100% { opacity: 1; } }
@keyframes ghost-b { 0%, 58% { opacity: 0; animation-timing-function: ease-out; } 62%, 100% { opacity: 1; } }
@keyframes done-a { 0%, 41% { clip-path: inset(0 100% 0 0); animation-timing-function: var(--ease); } 47%, 100% { clip-path: inset(0); } }
@keyframes done-b { 0%, 72% { clip-path: inset(0 100% 0 0); animation-timing-function: var(--ease); } 78%, 100% { clip-path: inset(0); } }
@keyframes hint-a { 0%, 40% { opacity: 1; } 43%, 100% { opacity: 0; } }
@keyframes hint-b { 0%, 71% { opacity: 1; } 74%, 100% { opacity: 0; } }
@keyframes tab { 0%, 39% { transform: none; } 41% { transform: translateY(3px); animation-timing-function: var(--ease); } 45%, 70% { transform: none; } 72% { transform: translateY(3px); animation-timing-function: var(--ease); } 76%, 100% { transform: none; } }
</style>
