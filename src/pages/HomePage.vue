<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { ref } from 'vue'
import FlowAnimation from '../components/FlowAnimation.vue'
import LiveSync from '../components/LiveSync.vue'
import PaletteAnimation from '../components/PaletteAnimation.vue'
import SpecAnimation from '../components/SpecAnimation.vue'
import SuggestAnimation from '../components/SuggestAnimation.vue'
import { repository } from '../data/site'

useHead({
  title: 'Dotnote · Markdown notes for Linux',
  meta: [{ name: 'description', content: 'A Markdown notes app for Linux that keeps your notes on your computer, syncs with folders and lets agents propose changes you approve.' }],
})

const views = [
  { id: 'edit', label: 'Edit', alt: 'Dotnote with the notebook sidebar, the note list and a Markdown note open in the editor.' },
  { id: 'split', label: 'Split', alt: 'The same note in split view, with Markdown on the left and the formatted note on the right.' },
  { id: 'preview', label: 'Preview', alt: 'The same note in preview, showing a formula, a table and a task list.' },
]
const view = ref(views[1])
</script>

<template>
  <section class="hero">
    <div class="wrap">
      <h1>Markdown notes that live on your computer</h1>
      <p class="lead">Dotnote is a notes app for Linux. Write in a fast editor, keep a notebook in step with a folder, and let agents suggest changes you approve.</p>
      <div class="cta">
        <RouterLink class="button" to="/docs/install">Install Dotnote</RouterLink>
        <RouterLink class="text" to="/docs">Read the docs</RouterLink>
      </div>
      <div class="views" role="group" aria-label="Editor view shown in the screenshot">
        <button v-for="item in views" :key="item.id" type="button" :aria-pressed="view.id === item.id" @click="view = item">{{ item.label }}</button>
      </div>
      <div class="shot main">
        <img class="on-light" :src="`/shots/${view.id}-light.webp`" :alt="view.alt" width="2040" height="1275" />
        <img class="on-dark" :src="`/shots/${view.id}-dark.webp`" :alt="view.alt" width="2040" height="1275" />
      </div>
    </div>
  </section>

  <section class="wrap block">
    <h2>Agents suggest. You have the last word.</h2>
    <p class="intro">Connect Claude Code, Codex or another MCP client to the notebooks you choose. Here is one edit, from your note to the file in your repository.</p>
    <FlowAnimation />
    <p class="more"><RouterLink to="/docs/agents">Connect an agent</RouterLink></p>
  </section>

  <section class="band">
    <div class="wrap block">
      <div class="pair">
        <div>
          <h2>Your OpenSpec changes, as notes</h2>
          <p class="intro">Ask your agent to link a change. Its proposal, design, tasks and specs become notes you can read and edit, and the files in the repository stay in step.</p>
          <p class="prompt"><span>Tell your agent</span>Link openspec/changes/dark-mode to my Gateway notebook in Dotnote.</p>
          <p>When you archive the change its folder moves. The agent asks to move the link too, and your notes stay where they are.</p>
          <p><RouterLink to="/docs/openspec">Work with OpenSpec</RouterLink></p>
        </div>
        <SpecAnimation />
      </div>
      <div class="both">
        <h3>You edit the note, your agent edits the file</h3>
        <p class="intro">Both end up with the same text. If the file is open in Neovim, you watch it change there without touching a key, and Git sees an ordinary modified file. Try it here:</p>
        <LiveSync />
      </div>
    </div>
  </section>

  <section class="wrap block pair top">
    <div>
      <h2>Folder sync that doesn’t guess</h2>
      <p class="intro">Link a notebook to a folder of <code>.md</code> files and edit from either side. When something odd happens, Dotnote keeps your text and asks.</p>
      <p><RouterLink to="/docs/folder-sync">How folder sync works</RouterLink></p>
    </div>
    <dl>
      <div><dt>Both sides changed</dt><dd>You keep both versions, and the note is marked until they match.</dd></div>
      <div><dt>The folder vanished</dt><dd>The link pauses. It resumes when the folder is back, or you can point to its new place.</dd></div>
      <div><dt>A file was deleted</dt><dd>The note stays. You choose whether to recreate the file or stop syncing that note.</dd></div>
    </dl>
  </section>

  <section class="band">
    <div class="wrap block pair flip">
      <SuggestAnimation />
      <div>
        <h2>A next sentence, if you want one</h2>
        <p class="intro">Pause or start a new line, and a suggestion appears in grey. <kbd>Tab</kbd> takes it. Keep typing and it goes away.</p>
        <p>Use your own key for Anthropic or OpenAI, or a compatible model running on your computer. Suggestions are off until you turn them on.</p>
        <p><RouterLink to="/docs/ai">Set up AI</RouterLink></p>
      </div>
    </div>
  </section>

  <section>
    <div class="wrap block pair">
      <div>
        <h2>Find it by the bit you remember</h2>
        <p>Press <kbd>Ctrl+K</kbd> and type part of a title, a heading, a task or a command. In the note list, narrow things down with filters:</p>
        <p class="query"><code>tag:api status:"on hold" -draft</code></p>
        <p><RouterLink to="/docs/search">See every filter</RouterLink></p>
      </div>
      <PaletteAnimation />
    </div>
  </section>

  <section class="band">
    <div class="wrap block">
    <h2>What leaves your computer</h2>
    <p class="intro">Nothing, until you use a feature that needs the network. These are all of them.</p>
    <table>
        <thead><tr><th>If you…</th><th>This is sent</th><th>To</th></tr></thead>
        <tbody>
          <tr><td>Rewrite text with AI</td><td data-label="Sent">Your selection and instruction</td><td data-label="To">The provider you set up</td></tr>
          <tr><td>Turn on AI suggestions</td><td data-label="Sent">Text near the cursor, the title and the heading</td><td data-label="To">The provider you set up</td></tr>
          <tr><td>Publish a note</td><td data-label="Sent">That note</td><td data-label="To">GitHub, as a Gist</td></tr>
          <tr><td>Allow a web image</td><td data-label="Sent">A request for the image</td><td data-label="To">The site that hosts it</td></tr>
          <tr><td>Connect an agent</td><td data-label="Sent">The shared notes it reads</td><td data-label="To">Whatever service the agent uses</td></tr>
        </tbody>
      </table>
    <p class="more"><RouterLink to="/docs/data">Where your notes are stored</RouterLink></p>
    </div>
  </section>

  <section>
    <div class="wrap block pair install">
      <div>
        <h2>Build it in one go</h2>
        <p>Dotnote is built from source for now. The script checks what’s missing, then installs for your user without <code>sudo</code>.</p>
        <p><RouterLink to="/docs/install">See the requirements</RouterLink> or <a :href="repository">browse the code</a>.</p>
      </div>
      <pre tabindex="0"><code>git clone {{ repository }}.git
cd dotnote
./install.sh</code></pre>
    </div>
  </section>
</template>

<style scoped>
.hero { background: radial-gradient(circle at 1.5px 1.5px, var(--field-dot) 1.5px, transparent 0) 50% 0 / 26px 26px, linear-gradient(var(--field) 0 0); background-color: var(--field); background-image: radial-gradient(circle at 1.5px 1.5px, var(--field-dot) 1.5px, transparent 0); padding-top: clamp(48px, 8vw, 96px); position: relative; isolation: isolate; }
.hero::after { content: ''; position: absolute; inset: auto 0 0; height: clamp(90px, 18vw, 260px); background: var(--paper); z-index: -1; }
h1 { max-width: 13ch; font-size: clamp(2.7rem, 7.6vw, 5.4rem); font-weight: 780; letter-spacing: -.035em; line-height: 1; }
.lead { max-width: 56ch; margin: 24px 0 30px; font-size: clamp(1.1rem, 1.8vw, 1.3rem); }
.cta { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 26px; }
.text { font-weight: 650; padding-block: 10px; color: var(--ink); }
.views { display: flex; width: max-content; margin: 44px auto 14px; padding: 4px; gap: 2px; background: var(--paper); border-radius: 99px; }
.views button { min-height: 40px; padding: 0 18px; border: 0; border-radius: 99px; background: none; color: var(--ink-soft); font: 600 1rem var(--body); cursor: pointer; }
.views button:hover { color: var(--violet); }
.views button[aria-pressed='true'] { background: var(--violet); color: var(--on-violet); }
.shot { border-radius: 12px; overflow: hidden; border: 1px solid var(--line); box-shadow: 0 30px 70px rgb(var(--shade) / .22); background: var(--paper); }
.shot img { width: 100%; }
h2 { font-size: clamp(1.9rem, 4vw, 2.9rem); font-weight: 740; letter-spacing: -.025em; }
.block { padding-block: clamp(72px, 10vw, 128px); }
.intro { max-width: 62ch; margin: 16px 0 36px; font-size: 1.15rem; color: var(--ink-soft); }
.more { margin: 20px 0 0; }
.more a, .pair a { font-weight: 650; }
.pair { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: clamp(32px, 6vw, 80px); align-items: center; }
.flip { grid-template-columns: minmax(0, 6fr) minmax(0, 5fr); }
.top { align-items: start; }
.pair .intro { margin-bottom: 20px; }
.both { margin-top: clamp(64px, 8vw, 104px); }
h3 { font-size: clamp(1.5rem, 3vw, 2rem); letter-spacing: -.02em; }
.both .intro { margin: 12px 0 28px; }
.prompt { margin: 0 0 20px; padding: 14px 18px; border-radius: 10px; background: var(--paper); border: 1px solid var(--line); font: .9rem/1.6 var(--mono); }
.prompt span { display: block; font: 600 .9rem var(--body); color: var(--ink-soft); }
.band { background: var(--wash); }
kbd { padding: .1em .45em; border: 1px solid var(--line); border-bottom-width: 2px; border-radius: 6px; background: var(--paper); }
.query code { display: inline-block; padding: 10px 16px; border-radius: 10px; border: 1px solid var(--line); background: var(--paper); }
dl { margin: 0; }
dl div { padding: 20px 0; border-bottom: 1px solid var(--line); }
dl div:first-child { padding-top: 6px; }
dt { font: 700 1.25rem var(--display); }
dd { margin: 4px 0 0; color: var(--ink-soft); }
table { width: 100%; border-collapse: collapse; }
th, td { text-align: left; padding: 15px 24px 15px 0; border-bottom: 1px solid var(--line); }
th { color: var(--ink-soft); font-weight: 600; }
td:first-child { font-weight: 650; }
pre { margin: 0; padding: 24px 26px; border-radius: 14px; background: var(--code); color: var(--ink); border: 1px solid var(--line); font-size: .95rem; line-height: 1.9; overflow-x: auto; }
@media (max-width: 860px) {
  .pair { grid-template-columns: minmax(0, 1fr); }
  .flip > :first-child { order: 1; }
}
@media (max-width: 600px) {
  .main img { width: 200%; max-width: none; margin-left: -70%; }
  thead { position: absolute; clip-path: inset(50%); }
  tr { display: block; padding: 14px 0; border-bottom: 1px solid var(--line); }
  td { display: block; padding: 2px 0; border: 0; }
  td[data-label]::before { content: attr(data-label) ': '; color: var(--ink-soft); }
  pre { font-size: .8rem; padding: 18px; }
}
</style>
