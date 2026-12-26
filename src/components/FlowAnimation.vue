<template>
  <div class="flow">
    <ol class="steps">
      <li class="s1"><strong>You write</strong><span>Plain Markdown in a note.</span></li>
      <li class="s2"><strong>An agent proposes</strong><span>It reads what you shared and suggests an edit.</span></li>
      <li class="s3"><strong>You decide</strong><span>Check each changed line, then accept.</span></li>
      <li class="s4"><strong>The file follows</strong><span>The linked folder gets the same text.</span></li>
    </ol>

    <div
      class="stage mock"
      role="img"
      aria-label="Animation: a task list is written in Dotnote, Claude Code proposes ticking a task, the change is accepted, and the Markdown file in the linked folder updates."
    >
      <div class="window app" aria-hidden="true">
        <div class="side">
          <p class="brand"><img src="/logo.svg" alt="" width="16" height="16" />Dotnote</p>
          <p class="nav">All Notes</p>
          <p class="head">Notebooks</p>
          <p class="nav current">API design</p>
          <p class="nav">Runbooks</p>
          <p class="nav">Home</p>
          <div class="agent scene">
            <p class="connected">1 agent connected</p>
            <p class="badge">Review 1 proposal</p>
          </div>
        </div>
        <div class="editor">
          <p class="title">Rate limiting</p>
          <p class="meta"><i class="dot"></i>Active <b>api</b><b class="spec">spec</b></p>
          <div class="code scene">
            <p><span class="type t1"><span class="txt"><i class="hash">##</i> <i class="h">To do</i></span><span class="caret"></span></span></p>
            <p><span class="type t2"><span class="txt"><i class="mk">- [x]</i> Pick the algorithm</span><span class="caret"></span></span></p>
            <p class="changed"><span class="type t3"><span class="txt"><i class="mk">- [<i class="box"><i class="on">x</i></i>]</i> Send Retry-After</span><span class="caret"></span></span></p>
            <p class="added"><i class="mk">- [ ]</i> Tell API clients</p>
          </div>
        </div>
        <div class="dialog">
          <p class="dtitle">Review agent proposal</p>
          <p class="from">Claude Code · Rate limiting</p>
          <div class="diff">
            <p class="same">- [x] Pick the algorithm</p>
            <p class="minus">− - [ ] Send Retry-After</p>
            <p class="plus">+ - [x] Send Retry-After</p>
            <p class="plus">+ - [ ] Tell API clients</p>
          </div>
          <p class="actions"><span>Reject</span><span class="accept">Accept change
            <svg class="pointer" viewBox="0 0 24 24" width="24" height="24"><path d="M4 2l15 11.5-7 .9L8.6 21z" fill="#fff" stroke="#1b1540" stroke-width="1.6" stroke-linejoin="round" /></svg>
          </span></p>
        </div>
      </div>

      <div class="window term" aria-hidden="true">
        <p class="bar">claude</p>
        <div class="lines scene">
          <p class="l1"><span class="type ask"><span class="txt">&gt; Retry-After is live, update the note</span><span class="caret"></span></span></p>
          <p class="l2"><i>●</i> read_note</p>
          <p class="l3"><i>●</i> propose_patch_note</p>
          <p class="l4"><span class="wait">Waiting for your approval…</span><span class="done">Approved in Dotnote</span></p>
        </div>
      </div>

      <div class="window file" aria-hidden="true">
        <p class="bar">gateway/docs/rate-limiting.md</p>
        <div class="lines scene">
          <div class="disk">
            <p>## To do</p>
            <p>- [x] Pick the algorithm</p>
            <p class="fchanged">- [<i class="box"><i class="on">x</i></i>] Send Retry-After</p>
            <p class="fadded">- [ ] Tell API clients</p>
          </div>
        </div>
      </div>

      <span class="packet p1" aria-hidden="true"><i></i></span>
      <span class="packet p2" aria-hidden="true"><i></i></span>
    </div>
    <label class="pause"><input type="checkbox" />Pause animation</label>
  </div>
</template>

<style scoped>
.flow { --t: 18s; --ease: cubic-bezier(.22, 1, .36, 1); --travel: cubic-bezier(.6, 0, .25, 1); }
p { margin: 0; }
i { font-style: normal; }

.steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; list-style: none; margin: 0 0 28px; padding: 0; }
.steps li { position: relative; padding-top: 16px; }
.steps li::before, .steps li::after { content: ''; position: absolute; inset: 0 0 auto; height: 4px; border-radius: 4px; background: var(--line); }
.steps li::after { background: var(--violet); transform-origin: left; }
.steps strong { display: block; font: 700 1.15rem var(--display); }
.steps span { display: block; font-size: 16px; line-height: 1.5; color: var(--ink-body); }

.stage { position: relative; container-type: inline-size; display: grid; grid-template: 1fr 1fr / minmax(0, 1.75fr) minmax(0, 1fr); gap: 16px; }
.window { position: relative; overflow: hidden; background: var(--a-paper); color: var(--a-ink); border: 1px solid var(--a-line); border-radius: 12px; font-size: .875rem; }
.app { grid-row: span 2; display: grid; grid-template-columns: 168px minmax(0, 1fr); min-height: 400px; }
.side { display: flex; flex-direction: column; background: var(--a-side); border-right: 1px solid var(--a-line); padding: 12px 8px; color: var(--a-muted); }
.side p { padding: 5px 8px; border-radius: 5px; }
.side .brand { display: flex; align-items: center; gap: 6px; }
.side .head { margin-top: 10px; font-size: .8rem; }
.side .current { background: var(--a-on); color: var(--a-ink); }
.agent { margin-top: auto; }
.side .badge { opacity: 0; background: var(--a-accent); color: var(--a-accent-ink); font-weight: 650; }
.editor { padding: 18px 22px; }
.title { font: 600 1.3rem var(--body); }
.meta { display: flex; align-items: center; gap: 7px; margin: 6px 0 20px; color: var(--a-muted); }
.dot { width: 9px; height: 9px; border-radius: 50%; background: #8f9db5; }
.meta b { font-weight: 500; font-size: .78rem; padding: 0 8px; border-radius: 99px; background: color-mix(in srgb, #c13aa8 22%, var(--a-paper)); color: var(--a-ink); }
.meta .spec { background: color-mix(in srgb, #1c9c92 24%, var(--a-paper)); }
.code { font: 500 clamp(.85rem, 1.5vw, 1.1rem)/2.1 var(--mono); }
.code p, .disk p, .diff p { white-space: pre; padding-inline: 6px; margin-inline: -6px; border-radius: 4px; }
.type { position: relative; display: inline-block; vertical-align: top; white-space: pre; }
.txt { display: inline-block; }
.caret { position: absolute; inset: .35em 0; border-right: 2px solid var(--violet); opacity: 0; }
.changed, .added, .fchanged, .fadded { position: relative; isolation: isolate; }
:is(.changed, .added, .fchanged, .fadded)::before { content: ''; position: absolute; inset: 0; z-index: -1; background: var(--a-hit); opacity: 0; }
.on { display: inline-block; }
.packet { position: absolute; left: 0; top: 0; opacity: 0; pointer-events: none; }
.packet i { display: block; width: 16px; height: 16px; border-radius: 50%; background: radial-gradient(circle at 32% 28%, #d9d4ff, #8063ef 60%, #6745d6); box-shadow: 0 0 0 6px rgb(128 99 239 / .22); }
.hash { color: var(--a-mark); font-weight: 700; }
.h { color: var(--a-head); font-weight: 700; }
.mk { color: var(--a-task); }
.box { display: inline-block; width: 1ch; }

.dialog { position: absolute; left: calc(50% + 84px); bottom: 22px; width: min(500px, 100% - 196px); translate: -50% 0; padding: 16px 18px; background: var(--a-paper); border: 1px solid var(--a-line); border-radius: 12px; box-shadow: 0 18px 50px rgb(var(--shade) / .32); opacity: 0; }
.dtitle { font-weight: 700; font-size: 1rem; }
.from { color: var(--a-muted); }
.diff { margin: 10px 0 14px; padding: 8px 12px; background: var(--a-code); border: 1px solid var(--a-line); border-radius: 7px; font: .74rem/1.7 var(--mono); overflow: hidden; }
.diff p { border-radius: 0; }
.diff .same::before { content: '  '; }
.diff .minus { background: color-mix(in srgb, #d63a4c 20%, var(--a-paper)); }
.diff .plus { background: color-mix(in srgb, #1c9c5a 22%, var(--a-paper)); }
.actions { display: flex; justify-content: flex-end; gap: 8px; }
.actions span { padding: 6px 14px; border: 1px solid var(--a-line); border-radius: 7px; }
.actions .accept { position: relative; background: var(--a-accent); color: var(--a-accent-ink); border-color: transparent; font-weight: 650; }
.pointer { position: absolute; left: 62%; top: 52%; }

.bar { padding: 9px 14px; border-bottom: 1px solid var(--a-line); background: var(--a-side); color: var(--a-muted); font: .78rem var(--mono); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.lines { padding: 14px; font: .8rem/1.95 var(--mono); }
.term .lines i { color: var(--a-accent); }
.l1 { overflow: hidden; }
.l4 { display: grid; }
.l4 span { grid-area: 1 / 1; }
.wait { opacity: 0; color: var(--a-muted); }
.done { font-weight: 700; }

@media (max-width: 860px) {
  .packet { display: none; }
  .steps { grid-template-columns: 1fr 1fr; }
  .stage { grid-template: none / minmax(0, 1fr); }
  .app { grid-row: auto; }
}
@media (max-width: 600px) {
  .steps { gap: 18px 16px; }
  .app { grid-template-columns: minmax(0, 1fr); min-height: 380px; }
  .side { display: none; }
  .dialog { left: 50%; width: calc(100% - 28px); }
  .editor { padding: 16px; }
}
@media (max-width: 420px) {
  .dialog { width: calc(100% - 16px); padding-inline: 12px; }
  .diff { padding-inline: 8px; }
  .ask .txt { white-space: pre-wrap; }
  .ask .caret { display: none; }
}

@media (prefers-reduced-motion: no-preference) {
  .flow:has(.pause input:checked) *,
  .flow:has(.pause input:checked) *::before,
  .flow:has(.pause input:checked) *::after { animation-play-state: paused !important; }

  .steps li::after, .scene, .txt, .caret, .badge, .dialog, .accept, .pointer, .on, .added, .disk, .fadded, .l2, .l3, .wait, .done, .packet, .packet i,
  :is(.changed, .added, .fchanged, .fadded)::before { animation: var(--t) linear infinite; }
  .badge, .dialog, .accept, .pointer, .packet, .packet i { will-change: transform, opacity; }

  .s1::after { animation-name: step-1 !important; }
  .s2::after { animation-name: step-2 !important; }
  .s3::after { animation-name: step-3 !important; }
  .s4::after { animation-name: step-4 !important; }
  .scene { animation-name: scene; }
  .t1 .txt { animation-name: wipe-1; }
  .t1 .caret { animation-name: caret-1; }
  .t2 .txt { animation-name: wipe-2; }
  .t2 .caret { animation-name: caret-2; }
  .t3 .txt { animation-name: wipe-3; }
  .t3 .caret { animation-name: caret-3; }
  .ask .txt { animation-name: wipe-4; }
  .ask .caret { animation-name: caret-4; }
  .disk { animation-name: rise-22; }
  .l2 { animation-name: rise-35; }
  .l3 { animation-name: rise-39; }
  .wait { animation-name: waiting; }
  .badge { animation-name: badge; }
  .dialog { animation-name: dialog; }
  .pointer { animation-name: pointer; }
  .accept { animation-name: press; }
  .p1 { animation-name: p1-x; }
  .p1 i { animation-name: p1-y; }
  .p2 { animation-name: p2-x; }
  .p2 i { animation-name: p2-y; }
  .app .on { animation-name: pop-63; }
  .app .added { animation-name: rise-64; }
  .done { animation-name: rise-65; }
  .app :is(.changed, .added)::before { animation-name: glow-63; }
  .file .on { animation-name: pop-70; }
  .fadded { animation-name: rise-71; }
  .file :is(.fchanged, .fadded)::before { animation-name: glow-70; }
}

@keyframes step-1 { 0% { transform: scaleX(0); opacity: 1; } 22%, 96% { transform: scaleX(1); opacity: 1; } 98.5%, 100% { transform: scaleX(1); opacity: 0; } }
@keyframes step-2 { 0%, 22% { transform: scaleX(0); opacity: 1; } 45%, 96% { transform: scaleX(1); opacity: 1; } 98.5%, 100% { transform: scaleX(1); opacity: 0; } }
@keyframes step-3 { 0%, 45% { transform: scaleX(0); opacity: 1; } 63%, 96% { transform: scaleX(1); opacity: 1; } 98.5%, 100% { transform: scaleX(1); opacity: 0; } }
@keyframes step-4 { 0%, 63% { transform: scaleX(0); opacity: 1; } 76%, 96% { transform: scaleX(1); opacity: 1; } 98.5%, 100% { transform: scaleX(1); opacity: 0; } }
@keyframes scene { 0%, 96% { opacity: 1; } 98.5%, 100% { opacity: 0; } }
@keyframes wipe-1 { 0%, 2% { clip-path: inset(0 100% 0 0); } 5%, 100% { clip-path: inset(0 0 0 0); } }
@keyframes caret-1 { 0%, 1.4% { transform: translateX(-100%); opacity: 0; } 2% { transform: translateX(-100%); opacity: 1; } 5% { transform: none; opacity: 1; } 6%, 100% { transform: none; opacity: 0; } }
@keyframes wipe-2 { 0%, 6.5% { clip-path: inset(0 100% 0 0); } 12.5%, 100% { clip-path: inset(0 0 0 0); } }
@keyframes caret-2 { 0%, 5.9% { transform: translateX(-100%); opacity: 0; } 6.5% { transform: translateX(-100%); opacity: 1; } 12.5% { transform: none; opacity: 1; } 13.5%, 100% { transform: none; opacity: 0; } }
@keyframes wipe-3 { 0%, 14% { clip-path: inset(0 100% 0 0); } 20%, 100% { clip-path: inset(0 0 0 0); } }
@keyframes caret-3 { 0%, 13.4% { transform: translateX(-100%); opacity: 0; } 14% { transform: translateX(-100%); opacity: 1; } 20% { transform: none; opacity: 1; } 21%, 100% { transform: none; opacity: 0; } }
@keyframes wipe-4 { 0%, 25% { clip-path: inset(0 100% 0 0); } 33%, 100% { clip-path: inset(0 0 0 0); } }
@keyframes caret-4 { 0%, 24.4% { transform: translateX(-100%); opacity: 0; } 25% { transform: translateX(-100%); opacity: 1; } 33% { transform: none; opacity: 1; } 34%, 100% { transform: none; opacity: 0; } }
@keyframes rise-22 { 0%, 22% { opacity: 0; transform: translateY(8px); animation-timing-function: var(--ease); } 26%, 100% { opacity: 1; transform: none; } }
@keyframes rise-35 { 0%, 35% { opacity: 0; transform: translateY(8px); animation-timing-function: var(--ease); } 39%, 100% { opacity: 1; transform: none; } }
@keyframes rise-39 { 0%, 39% { opacity: 0; transform: translateY(8px); animation-timing-function: var(--ease); } 43%, 100% { opacity: 1; transform: none; } }
@keyframes rise-64 { 0%, 64% { opacity: 0; transform: translateY(8px); animation-timing-function: var(--ease); } 68%, 100% { opacity: 1; transform: none; } }
@keyframes rise-65 { 0%, 65% { opacity: 0; transform: translateY(8px); animation-timing-function: var(--ease); } 69%, 100% { opacity: 1; transform: none; } }
@keyframes rise-71 { 0%, 71% { opacity: 0; transform: translateY(8px); animation-timing-function: var(--ease); } 75%, 100% { opacity: 1; transform: none; } }
@keyframes pop-63 { 0%, 63% { opacity: 0; transform: scale(.3); animation-timing-function: var(--ease); } 66%, 100% { opacity: 1; transform: none; } }
@keyframes glow-63 { 0%, 63% { opacity: 0; animation-timing-function: ease-out; } 66%, 73% { opacity: 1; animation-timing-function: ease-in-out; } 82%, 100% { opacity: 0; } }
@keyframes pop-70 { 0%, 70% { opacity: 0; transform: scale(.3); animation-timing-function: var(--ease); } 73%, 100% { opacity: 1; transform: none; } }
@keyframes glow-70 { 0%, 70% { opacity: 0; animation-timing-function: ease-out; } 73%, 80% { opacity: 1; animation-timing-function: ease-in-out; } 89%, 100% { opacity: 0; } }
@keyframes waiting { 0%, 42% { opacity: 0; } 45%, 62% { opacity: 1; } 64.5%, 100% { opacity: 0; } }
@keyframes badge { 0%, 44.5% { opacity: 0; transform: scale(.9); animation-timing-function: var(--ease); } 48%, 62% { opacity: 1; transform: none; animation-timing-function: ease-in; } 64.5%, 100% { opacity: 0; transform: scale(.96); } }
@keyframes dialog { 0%, 47% { opacity: 0; transform: translateY(26px) scale(.97); animation-timing-function: var(--ease); } 51%, 61.5% { opacity: 1; transform: none; animation-timing-function: ease-in; } 64%, 100% { opacity: 0; transform: translateY(8px) scale(.98); } }
@keyframes pointer { 0%, 51% { transform: translate(-190px, -46px); animation-timing-function: cubic-bezier(.5, 0, .15, 1); } 58.5%, 100% { transform: none; } }
@keyframes press { 0%, 59% { transform: none; animation-timing-function: ease-out; } 60% { transform: scale(.95); animation-timing-function: var(--ease); } 62%, 100% { transform: none; } }
@keyframes p1-x { 0%, 40% { opacity: 0; transform: translateX(66cqw); } 41.2% { opacity: 1; transform: translateX(66cqw); animation-timing-function: var(--travel); } 45.6% { opacity: 1; transform: translateX(76px); } 47%, 100% { opacity: 0; transform: translateX(76px); } }
@keyframes p1-y { 0%, 41.2% { transform: translateY(103px); animation-timing-function: cubic-bezier(.5, 0, .6, 1); } 45.6%, 100% { transform: translateY(366px); } }
@keyframes p2-x { 0%, 61.5% { opacity: 0; transform: translateX(52cqw); } 62.8% { opacity: 1; transform: translateX(52cqw); animation-timing-function: var(--travel); } 69% { opacity: 1; transform: translateX(65.5cqw); } 71%, 100% { opacity: 0; transform: translateX(65.5cqw); } }
@keyframes p2-y { 0%, 62.8% { transform: translateY(345px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); } 69%, 100% { transform: translateY(318px); } }
</style>
