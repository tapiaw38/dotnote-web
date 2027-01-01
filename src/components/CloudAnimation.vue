<script setup lang="ts">
import PhoneFrame from './PhoneFrame.vue'

const lock = 'M7 11V8a5 5 0 0 1 10 0v3M5 11h14v9H5z'
</script>

<template>
  <div class="sync">
    <div class="stage mock" role="img" aria-label="Animation: a task written on a phone is encrypted, passes through Dotnote Cloud as unreadable text, and appears in the same note on a computer.">
      <PhoneFrame class="from" aria-hidden="true">
        <div class="note">
          <p class="title">Packing list</p>
          <p class="meta">Home · Active</p>
          <div class="code">
            <p><i class="mk">- [x]</i> Passport</p>
            <p><i class="mk">- [x]</i> Camera</p>
            <p><span class="type"><span class="txt"><i class="mk">- [ ]</i> Phone charger</span><span class="caret"></span></span></p>
          </div>
        </div>
      </PhoneFrame>

      <div class="lane" aria-hidden="true">
        <span class="wire"><i class="packet first"><svg viewBox="0 0 24 24" width="17" height="17"><path :d="lock" /></svg></i></span>
        <div class="cloud">
          <svg viewBox="0 0 24 24" width="26" height="26"><path :d="lock" /></svg>
          <strong>Dotnote Cloud</strong>
          <p class="cipher"><span>9fK2·xQ7b·A0</span><span>c4Zr·1mHv·e8</span><span>Tq6w·Lp3s·5D</span></p>
          <small>Encrypted copy</small>
        </div>
        <span class="wire"><i class="packet second"><svg viewBox="0 0 24 24" width="17" height="17"><path :d="lock" /></svg></i></span>
      </div>

      <div class="window" aria-hidden="true">
        <p class="bar"><img src="/logo.svg" alt="" width="16" height="16" />Dotnote<span>Synced</span></p>
        <div class="note">
          <p class="title">Packing list</p>
          <p class="meta">Home · Active</p>
          <div class="code">
            <p><i class="mk">- [x]</i> Passport</p>
            <p><i class="mk">- [x]</i> Camera</p>
            <p class="arrived"><i class="mk">- [ ]</i> Phone charger</p>
          </div>
        </div>
      </div>
    </div>
    <label class="pause"><input type="checkbox" />Pause animation</label>
  </div>
</template>

<style scoped>
.sync { --t: 11s; --ease: cubic-bezier(.22, 1, .36, 1); --phone-w: 232px; --phone-h: 372px; container: scene / inline-size; }
p { margin: 0; }
i { font-style: normal; }
.stage { --dx: 100cqw; --dy: 0px; display: grid; grid-template-columns: auto minmax(0, 1fr) minmax(0, 340px); align-items: center; line-height: 1.5; }
.note { height: 100%; padding: 16px 18px; background: var(--a-paper); color: var(--a-ink); }
.title { font: 650 1.2rem var(--body); }
.meta { margin: 4px 0 14px; font-size: .85rem; color: var(--a-muted); }
.code { font: 500 .85rem/2.2 var(--mono); white-space: nowrap; }
.mk { color: var(--a-task); }
.type { position: relative; display: inline-block; }
.txt { display: inline-block; }
.caret { position: absolute; inset: .4em 0; border-right: 2px solid var(--violet); opacity: 0; }
.window { min-width: 0; overflow: hidden; border: 1px solid var(--a-line); border-radius: 12px; background: var(--a-paper); color: var(--a-ink); box-shadow: 0 18px 40px rgb(var(--shade) / .16); }
.window .note { min-height: 232px; }
.bar { display: flex; align-items: center; gap: 7px; padding: 9px 14px; border-bottom: 1px solid var(--a-line); background: var(--a-side); font-size: .85rem; }
.bar span { margin-left: auto; color: var(--a-muted); }
.arrived { margin-inline: -6px; padding-inline: 6px; border-radius: 5px; }

.lane { display: flex; align-items: center; align-self: stretch; }
.wire { position: relative; flex: 1; height: 44px; container-type: size; background: repeating-linear-gradient(90deg, var(--violet) 0 6px, transparent 6px 14px) center / 100% 2px no-repeat; }
.packet { position: absolute; left: -17px; top: 5px; display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; background: var(--violet); color: var(--on-violet); box-shadow: 0 0 0 7px rgb(128 99 239 / .22), 0 0 26px rgb(128 99 239 / .7); opacity: 0; }
svg path { fill: none; stroke: currentColor; stroke-width: 2; stroke-linejoin: round; }
.cloud { position: relative; z-index: 1; flex: none; display: grid; justify-items: center; gap: 2px; width: 160px; padding: 18px 10px; border-radius: 20px; background: var(--paper); color: var(--violet); box-shadow: 0 14px 34px rgb(var(--shade) / .18); }
.cloud strong { font: 700 1rem var(--display); color: var(--ink); }
.cloud small { font-size: .8rem; color: var(--ink-soft); }
.cipher { display: grid; font: 600 .78rem/2 var(--mono); }
.cipher span { grid-area: 1 / 1; }
.cipher span + span { opacity: 0; }

@container scene (max-width: 820px) {
  .stage { --dx: 0px; --dy: 100cqh; grid-template-columns: minmax(0, 1fr); justify-items: center; }
  .from { height: 300px; }
  .lane { flex-direction: column; }
  .wire { flex: none; width: 44px; height: 64px; background: repeating-linear-gradient(var(--violet) 0 6px, transparent 6px 14px) center / 2px 100% no-repeat; }
  .packet { left: 5px; top: -17px; }
  .window { width: 100%; max-width: 400px; }
  .window .note { min-height: 0; }
}
@media (prefers-reduced-motion: no-preference) {
  .sync:has(.pause input:checked) * { animation-play-state: paused !important; }
  .txt, .caret, .packet, .cloud, .arrived, .bar span { animation: var(--t) linear infinite; }
  .txt { animation-name: wipe; }
  .caret { animation-name: caret; }
  .first { animation-name: first; }
  .second { animation-name: second; }
  .cloud { animation-name: hold; }
  .arrived { animation-name: arrive; }
  .bar span { animation-name: synced; }
  .cipher span { animation: cipher 1.8s steps(1) infinite; }
  .cipher span:nth-child(2) { animation-delay: -1.2s; }
  .cipher span:nth-child(3) { animation-delay: -.6s; }
}
@keyframes wipe { 0%, 5% { clip-path: inset(0 100% 0 0); opacity: 1; } 24%, 94% { clip-path: inset(0); opacity: 1; } 98%, 100% { clip-path: inset(0); opacity: 0; } }
@keyframes caret { 0%, 5% { opacity: 1; transform: translateX(-100%); } 24%, 30% { opacity: 1; transform: none; } 32%, 100% { opacity: 0; transform: none; } }
@keyframes first { 0%, 29% { opacity: 0; transform: scale(.4); animation-timing-function: var(--ease); } 33% { opacity: 1; transform: none; animation-timing-function: ease-in-out; } 45% { opacity: 1; transform: translate(var(--dx), var(--dy)); } 47%, 100% { opacity: 0; transform: translate(var(--dx), var(--dy)) scale(.4); } }
@keyframes second { 0%, 54% { opacity: 0; transform: scale(.4); animation-timing-function: var(--ease); } 57% { opacity: 1; transform: none; animation-timing-function: ease-in-out; } 69% { opacity: 1; transform: translate(var(--dx), var(--dy)); } 71%, 100% { opacity: 0; transform: translate(var(--dx), var(--dy)) scale(.4); } }
@keyframes hold { 0%, 44% { transform: none; animation-timing-function: var(--ease); } 48% { transform: scale(1.07); } 56%, 100% { transform: none; } }
@keyframes arrive { 0%, 70% { opacity: 0; transform: translateY(8px); background: var(--a-hit); animation-timing-function: var(--ease); } 75%, 86% { opacity: 1; transform: none; background: var(--a-hit); } 91%, 94% { opacity: 1; transform: none; background: transparent; } 98%, 100% { opacity: 0; transform: none; background: transparent; } }
@keyframes synced { 0%, 70% { opacity: 0; } 75%, 94% { opacity: 1; } 98%, 100% { opacity: 0; } }
@keyframes cipher { 0% { opacity: 1; } 33.33%, 100% { opacity: 0; } }
</style>
