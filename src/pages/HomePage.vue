<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { ref } from 'vue'
import CloudAnimation from '../components/CloudAnimation.vue'
import FlowAnimation from '../components/FlowAnimation.vue'
import LogoParticles from '../components/LogoParticles.vue'
import LiveSync from '../components/LiveSync.vue'
import PhoneAnimation from '../components/PhoneAnimation.vue'
import PlanList from '../components/PlanList.vue'
import PaletteAnimation from '../components/PaletteAnimation.vue'
import SiteFooter from '../components/SiteFooter.vue'
import SuggestAnimation from '../components/SuggestAnimation.vue'
import TerminalAnimation from '../components/TerminalAnimation.vue'

useHead({
  title: 'Dotnote · Markdown notes for Linux, Windows and Android',
  meta: [{ name: 'description', content: 'Local Markdown notes for Linux and Windows, with an Android beta, encrypted Cloud Sync, folder sync, agent proposals, terminal commands and links to your code.' }],
})

const shots = `${import.meta.env.BASE_URL}shots/`
const views = [
  { id: 'edit', label: 'Edit', alt: 'Dotnote with the notebook sidebar, the note list and a Markdown note open in the editor.' },
  { id: 'split', label: 'Split', alt: 'The same note in split view, with Markdown on the left and the formatted note on the right.' },
  { id: 'preview', label: 'Preview', alt: 'The same note in preview, showing a formula, a table and a task list.' },
]
const view = ref(views[0].id)
</script>

<template>
  <section class="hero">
    <div class="tint backdrop" aria-hidden="true"></div>
    <div class="wrap">
      <div class="opening">
        <h1>Your notes stay as plain Markdown on your computer</h1>
        <LogoParticles class="mark" />
      </div>
      <div class="intro">
        <p>Dotnote is a notes app for Linux and Windows, with a beta for Android. Write in a quick editor, link a notebook to a folder, and review any change an agent proposes before it lands.</p>
        <div class="actions">
          <RouterLink to="/docs/install" class="button">Install Dotnote</RouterLink>
          <RouterLink to="/docs/android" class="button second">Get the Android beta</RouterLink>
        </div>
      </div>
      <div class="views" role="group" aria-label="Editor view shown in the image">
        <button v-for="item in views" :key="item.id" type="button" :aria-pressed="view === item.id" @click="view = item.id">{{ item.label }}</button>
      </div>
      <div class="picture">
        <div v-for="item in views" :key="item.id" class="view" :class="{ shown: view === item.id }" :aria-hidden="view !== item.id">
          <img class="on-light" :src="`${shots}${item.id}-light.webp`" :alt="item.alt" width="2040" height="1148" />
          <img class="on-dark" :src="`${shots}${item.id}-dark.webp`" :alt="item.alt" width="2040" height="1148" />
        </div>
      </div>
    </div>
  </section>

  <div class="wrap">
    <section class="feature">
      <div class="head">
        <h2>Cloud Sync across devices</h2>
        <div>
          <p><strong>Free beta.</strong> Sync encrypted notes and attachments across devices, including Android. The Free plan starts when you create your account. Paid plans are coming soon.</p>
          <RouterLink to="/docs/cloud-sync#turn-it-on">Set up Cloud Sync</RouterLink>
        </div>
      </div>
      <div class="tint panel"><CloudAnimation /></div>
      <PlanList />
    </section>

    <section class="feature">
      <div class="head">
        <h2>Your notes, now on Android</h2>
        <div>
          <p><strong>Beta.</strong> Read and write the same Markdown notes on your phone, with or without a connection. An account is only needed to sync.</p>
          <RouterLink to="/docs/android">Get Dotnote for Android</RouterLink>
        </div>
      </div>
      <div class="tint panel"><PhoneAnimation /></div>
    </section>

    <section class="feature">
      <div class="head">
        <h2>An agent suggests, you decide</h2>
        <div>
          <p>Connect Claude Code or Codex over MCP to the notebooks you choose. By default their edits wait for your approval. Pending proposals survive a restart, and the note list shows which project and branch an agent wrote from.</p>
          <RouterLink to="/docs/agents">Connect an agent</RouterLink>
        </div>
      </div>
      <div class="tint panel"><FlowAnimation /></div>
    </section>

    <section class="feature">
      <div class="head">
        <h2>Work on OpenSpec changes from both sides</h2>
        <div>
          <p>Link a change and its proposal, design, tasks and specs become notes. You edit the note, your agent edits the file, and Git sees an ordinary modified file.</p>
          <RouterLink to="/docs/openspec">Work with OpenSpec</RouterLink>
        </div>
      </div>
      <div class="tint panel"><LiveSync /></div>
    </section>

    <section class="feature">
      <div class="head">
        <h2>Go from a note to the terminal or your editor</h2>
        <div>
          <p>On Linux, find notes from the command line and save edits from Neovim without closing it. In the app, click a source link in the preview to open the file at the right line.</p>
          <RouterLink to="/docs/terminal">See the terminal commands</RouterLink>
        </div>
      </div>
      <div class="tint panel"><TerminalAnimation /></div>
      <dl>
        <div><dt>Find and read</dt><dd>Filter by notebook, tag or status with <code>dotnote ls</code>. Read formatted Markdown and simple Mermaid flowcharts with <code>dotnote show</code>.</dd></div>
        <div><dt>Copy a note link</dt><dd>Use <code>dotnote link</code> to send a note address to an agent or <RouterLink to="/docs/links#open-a-note-from-another-app">open it from another app</RouterLink>.</dd></div>
        <div><dt>Open the code</dt><dd><RouterLink to="/docs/links#open-a-source-file">Click a source link or a code block’s filename</RouterLink> to jump to the cited line in your editor.</dd></div>
      </dl>
    </section>

    <section class="feature">
      <div class="head">
        <h2>Folder sync that keeps your text</h2>
        <div>
          <p>Link a notebook to a folder of Markdown files and edit from either side. If the folder is in a Git repository, the sidebar shows its current branch. When both copies change, Dotnote keeps both.</p>
          <RouterLink to="/docs/folder-sync">How folder sync works</RouterLink>
        </div>
      </div>
      <dl>
        <div><dt>Both sides changed</dt><dd>You keep both versions, and the note is marked until they match.</dd></div>
        <div><dt>The folder disappeared</dt><dd>The link pauses until it’s back, or until you choose its new place.</dd></div>
        <div><dt>A file was deleted</dt><dd>The note stays. Recreate the file or stop syncing that note.</dd></div>
      </dl>
    </section>

    <div class="pair">
      <section class="half">
        <h2>Find a note by the part you remember</h2>
        <p>Press Ctrl+K and type a title, a heading or a command. In the note list, filter by <code>tag:api</code> or <code>status:"on hold"</code>.</p>
        <RouterLink to="/docs/search">See every filter</RouterLink>
        <div class="tint panel"><PaletteAnimation /></div>
      </section>
      <section class="half">
        <h2>A next sentence, if you want one</h2>
        <p>Pause after typing or erasing, or start a new line, and a suggestion appears in grey. Use Dotnote AI, your own key or a compatible model on your computer. It’s off until you turn it on.</p>
        <RouterLink to="/docs/ai">Set up AI</RouterLink>
        <div class="tint panel"><SuggestAnimation /></div>
      </section>
    </div>

    <section class="feature private">
      <div class="head">
        <h2>What leaves your computer</h2>
        <div>
          <p>Nothing, unless you turn on a feature that uses the network. These are all of them.</p>
          <RouterLink to="/docs/data">Where your notes are stored</RouterLink>
        </div>
      </div>
      <table>
        <thead><tr><th scope="col">When you</th><th scope="col">Sent</th><th scope="col">To</th></tr></thead>
        <tbody>
          <tr><td>Use Cloud Sync</td><td data-label="Sent">Encrypted notes and attachments, identifiers, sizes, dates and which files are unused</td><td data-label="To">Dotnote Cloud</td></tr>
          <tr><td>Sign in</td><td data-label="Sent">Account sign-in details</td><td data-label="To">Dotnote Cloud and Google</td></tr>
          <tr><td>Rewrite text with AI</td><td data-label="Sent">Your selection and instruction</td><td data-label="To">The provider you set up</td></tr>
          <tr><td>Turn on AI suggestions</td><td data-label="Sent">Text near the cursor, title and heading</td><td data-label="To">The provider you set up</td></tr>
          <tr><td>Publish a note</td><td data-label="Sent">That note</td><td data-label="To">GitHub, as a Gist</td></tr>
          <tr><td>Allow a web image</td><td data-label="Sent">A request for the image</td><td data-label="To">The site that hosts it</td></tr>
          <tr><td>Use a pasted address</td><td data-label="Sent">A request for the page</td><td data-label="To">The site that hosts it</td></tr>
          <tr><td>Connect an agent</td><td data-label="Sent">The shared notes it reads</td><td data-label="To">The service the agent uses</td></tr>
        </tbody>
      </table>
    </section>
  </div>

  <section class="tint install">
    <div class="wrap">
      <div>
        <h2>Install it with one command</h2>
        <p>It downloads the latest release, verifies its checksum and installs it for your user, without sudo or administrator rights. For x86-64 Linux and Windows 10 or 11.</p>
        <RouterLink to="/docs/install">See all requirements</RouterLink>
      </div>
      <div class="commands">
        <h3>Linux</h3>
        <pre tabindex="0">curl -fsSL https://raw.githubusercontent.com/tapiaw38/dotnote/main/install.sh | sh</pre>
        <h3>Windows (PowerShell)</h3>
        <pre tabindex="0">irm https://raw.githubusercontent.com/tapiaw38/dotnote/main/install.ps1 | iex</pre>
      </div>
    </div>
  </section>
  <SiteFooter />
</template>

<style scoped>
.hero { position: relative; overflow-x: clip; margin-top: -84px; padding-top: calc(84px + clamp(36px, 5.5vw, 76px)); }
.backdrop { position: absolute; inset: 0 0 clamp(90px, 17vw, 250px); z-index: -1; }
.backdrop::before { mask-image: linear-gradient(100deg, transparent 30%, #000 75%); }
.opening { display: grid; grid-template-columns: minmax(0, 1fr) clamp(200px, 24vw, 350px); gap: clamp(24px, 3vw, 40px); align-items: center; }
.mark { width: 100%; aspect-ratio: 1; margin-block: -40px; }
h1 { position: relative; z-index: 1; max-width: 15ch; font-size: clamp(42px, 7.2vw, 88px); font-weight: 760; letter-spacing: -.038em; line-height: .98; }
.intro { position: relative; z-index: 1; display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 28px 64px; align-items: end; margin-top: clamp(24px, 3vw, 38px); }
.intro p { max-width: 50ch; font-size: clamp(18px, 1.7vw, 21px); line-height: 1.5; color: var(--ink-body); }
.actions { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }
.second { background: none; color: var(--violet); box-shadow: inset 0 0 0 2px var(--violet); }
.second:hover { background: var(--violet); color: var(--on-violet); }
.views { display: flex; width: max-content; margin: clamp(32px, 4vw, 48px) auto 16px; padding: 4px; gap: 2px; border-radius: 99px; background: var(--paper); box-shadow: 0 4px 16px rgb(var(--shade) / .1); }
.views button { min-height: 44px; padding: 0 22px; border: 0; border-radius: 99px; background: none; color: var(--ink-body); font: 600 16px var(--body); cursor: pointer; transition: background-color .2s, color .2s; }
.views button:hover { color: var(--violet); }
.views button[aria-pressed='true'] { background: var(--violet); color: var(--on-violet); }
.view { grid-area: 1 / 1; opacity: 0; transition: opacity .25s; }
.view.shown { opacity: 1; }
.picture { display: grid; border-radius: 14px; overflow: hidden; background: var(--panel); box-shadow: 0 0 0 1px rgb(var(--shade) / .12), 0 36px 80px -12px rgb(var(--shade) / .34); }
.picture img { width: 100%; }

.feature { padding-top: clamp(88px, 11vw, 150px); }
.head { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 6fr); gap: 18px 64px; align-items: start; padding-top: 28px; border-top: 1px solid var(--ink); }
h2 { font-weight: 720; font-size: clamp(30px, 4.1vw, 50px); line-height: 1.04; letter-spacing: -.03em; }
.head h2 { max-width: 15ch; }
.head p, .half > p { max-width: 54ch; font-size: 18px; color: var(--ink-body); }
.head a, .half > a, .install a { display: inline-block; margin-top: 14px; font-weight: 650; color: var(--violet); }
.panel { margin-top: clamp(28px, 4vw, 48px); padding: clamp(16px, 3.2vw, 44px); border-radius: 22px; overflow: hidden; }
.panel::before { opacity: .45; }

dl { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px 48px; margin: clamp(28px, 4vw, 52px) 0 0; }
dt { font: 700 21px var(--display); }
dd { margin: 6px 0 0; color: var(--ink-body); }

.pair { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: repeat(3, auto) 1fr; column-gap: clamp(28px, 4vw, 48px); padding-top: clamp(88px, 11vw, 150px); }
.half { display: grid; grid-template-columns: minmax(0, 1fr); grid-row: span 4; grid-template-rows: subgrid; justify-items: start; padding-top: 28px; border-top: 1px solid var(--ink); }
.half h2 { max-width: 16ch; margin-bottom: 16px; font-size: clamp(28px, 3.2vw, 38px); }
.half .panel { display: grid; grid-template-columns: minmax(0, 1fr); align-items: center; width: 100%; padding: clamp(16px, 2.6vw, 32px); }

table { width: 100%; margin-top: clamp(28px, 4vw, 48px); border-collapse: collapse; }
th, td { padding: 17px 32px 17px 0; text-align: left; border-bottom: 1px solid var(--line); }
th { padding-block: 0 12px; border-color: var(--rule); font-weight: 500; font-size: 15px; color: var(--ink-soft); }
td { color: var(--ink-body); }
td:first-child { font-weight: 650; color: var(--ink); }

.install { margin-top: clamp(96px, 12vw, 160px); }
.install::before { mask-image: linear-gradient(100deg, transparent 35%, #000 80%); }
.install .wrap { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 32px 72px; align-items: center; padding-block: clamp(64px, 8vw, 112px); }
.install p { max-width: 46ch; margin-top: 16px; font-size: 18px; color: var(--ink-body); }
.commands { min-width: 0; }
.commands h3 { margin-bottom: 10px; font: 700 17px var(--display); }
.commands pre + h3 { margin-top: 24px; }
.install pre { white-space: pre-wrap; overflow-wrap: anywhere; padding: 22px 24px; border: 0; border-radius: 14px; background: var(--paper); box-shadow: 0 18px 44px -10px rgb(var(--shade) / .24); }

@media (max-width: 900px) {
  .opening { grid-template-columns: minmax(0, 1fr); }
  .mark { display: none; }
  .head, .pair, .intro, .install .wrap { grid-template-columns: minmax(0, 1fr); }
  .pair { grid-template-rows: none; }
  .half + .half { margin-top: 88px; }
  dl { grid-template-columns: minmax(0, 1fr); gap: 22px; }
}
@media (max-width: 600px) {
  .panel { margin-inline: -8px; border-radius: 18px; }
  .half .panel { width: calc(100% + 16px); }
  .head a, .half > a, .install p + a { margin-top: 4px; padding-block: 9px; }
  .view { min-width: 0; }
  .picture img { width: 200%; max-width: none; margin-left: -70%; }
  thead { position: absolute; clip-path: inset(50%); }
  table { display: block; border-top: 1px solid var(--rule); }
  tr { display: block; padding: 14px 0; border-bottom: 1px solid var(--line); }
  td { display: block; padding: 2px 0; border: 0; }
  td[data-label]::before { content: attr(data-label) ': '; color: var(--ink-soft); }
  .install pre { padding: 20px; font-size: 13px; }
}
</style>
