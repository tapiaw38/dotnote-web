import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readdirSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { homedir, tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright-core'
import sharp from 'sharp'
import { library } from './sample-library.mjs'

const app = resolve(process.env.DOTNOTE_DIR ?? '../dotnote')
const out = resolve('public/shots')
const cache = join(homedir(), '.cache/ms-playwright')
const executablePath =
  process.env.CHROME ??
  readdirSync(cache)
    .filter((name) => /^chromium-\d+$/.test(name))
    .sort()
    .reverse()
    .map((name) => join(cache, name, 'chrome-linux64/chrome'))
    .find(existsSync)

function renderWithApp(sources) {
  const dir = mkdtempSync(join(tmpdir(), 'dotnote-shots-'))
  writeFileSync(join(dir, 'main.go'), `package main

import (
	"encoding/json"
	"os"

	"dotnote/internal/adapters/markdown"
)

func main() {
	var in map[string]string
	if err := json.NewDecoder(os.Stdin).Decode(&in); err != nil { panic(err) }
	renderer := markdown.New()
	out := map[string]string{}
	for id, body := range in {
		out[id] = renderer.Render(body)
	}
	_ = json.NewEncoder(os.Stdout).Encode(out)
}
`)
  const overlay = join(dir, 'overlay.json')
  const virtual = join(app, 'cmd/zz-shots/main.go')
  writeFileSync(overlay, JSON.stringify({ Replace: { [virtual]: join(dir, 'main.go') } }))
  const stdout = execFileSync('go', ['run', '-overlay', overlay, './cmd/zz-shots'], { cwd: app, input: JSON.stringify(sources), maxBuffer: 1 << 26 })
  return JSON.parse(stdout)
}

const html = renderWithApp(Object.fromEntries(library.notes.map((note) => [note.id, note.body])))
const frontend = join(app, 'frontend')
const requireFromApp = createRequire(join(frontend, 'package.json'))
const vitePackage = requireFromApp.resolve('vite/package.json')
const { createServer } = await import(pathToFileURL(join(vitePackage, '../dist/node/index.js')).href)

process.chdir(frontend)
const server = await createServer({ root: frontend, configFile: join(frontend, 'vite.config.ts'), server: { host: '127.0.0.1', port: 0, strictPort: false }, logLevel: 'error' })
await server.listen()
const browser = await chromium.launch({ executablePath, args: ['--no-sandbox'] })

const proposal = {
  id: 'p1', notebookId: 'api', noteId: 'n1', title: 'Rate limiting', kind: 'patch',
  before: library.notes[0].body,
  after: library.notes[0].body.replace('- [ ] Return `Retry-After` on 429', '- [x] Return `Retry-After` on 429\n- [ ] Document the header for clients'),
  name: 'Claude Code', sessionId: 's1', createdAt: Date.now() - 40000,
}

const install = ({ library, html, view, theme, proposal, agents }) => {
  const settings = { order: 'updated-desc', fontSize: 14, previewFontSize: 15, fontFamily: 'JetBrains Mono, monospace', fontWeight: 'normal', lineHeight: 1.6, wrap: true, wrapMode: 'all', highlightActiveLine: false, statusBars: false, inlineImageWidgets: true, shortcuts: { newNote: 'Ctrl+N', templates: 'Ctrl+T', quick: 'Ctrl+K', settings: 'Ctrl+,', preview: 'Ctrl+E', split: 'Ctrl+P', sidebar: 'Ctrl+/', focus: 'Ctrl+Shift+D', search: 'Ctrl+F' } }
  const agent = agents
    ? { enabled: true, writes: true, books: ['api'], clients: [{ id: 's1', name: 'claude-code', project: 'gateway' }], pending: [proposal], activity: [{ name: 'claude-code', type: 'read', noteId: 'n1', sessionId: 's1', at: Date.now() - 60000 }, { name: 'claude-code', type: 'proposed', noteId: 'n1', sessionId: 's1', at: Date.now() - 40000 }] }
    : {}
  const answers = {
    LoadLibrary: () => library,
    SearchNotes: () => library.notes,
    ListTemplates: () => [], ListNotebookTemplates: () => [], IndexStatus: () => '',
    GetWorkspaceSettings: () => settings,
    GetOnboarding: () => ({ hidden: true, completed: [] }),
    GetUIState: () => ({ view, theme, noteId: 'n1', sidebarHidden: false, sidebarWidth: 210, listWidth: 270, agentPanel: { expanded: true, height: 120 } }),
    Status: () => [], Outline: () => [],
    RenderNote: (request) => html[request.noteId] ?? '',
    Review: () => proposal,
  }
  window.go = new Proxy({}, { get: () => new Proxy({}, { get: (_, api) => new Proxy({}, { get: (_, method) => async (...args) => {
    if (api === 'AgentAPI' && method === 'Get') return { data: agent }
    return { data: answers[method] ? JSON.parse(JSON.stringify(answers[method](...args))) : {} }
  } }) }) })
  window.runtime = new Proxy({}, { get: () => () => () => {} })
}

const scenes = [
  { name: 'edit', view: 'edit' },
  { name: 'split', view: 'split' },
  { name: 'preview', view: 'preview' },
]

try {
  for (const theme of ['light', 'dark']) {
    for (const scene of scenes) {
      const page = await browser.newPage({ viewport: { width: 1360, height: 765 }, deviceScaleFactor: 2 })
      page.on('pageerror', (error) => console.error(scene.name, error.message))
      await page.addInitScript(install, { library, html, theme, proposal, view: scene.view, agents: scene.agents === true })
      await page.goto(server.resolvedUrls.local[0])
      await page.waitForSelector('.note-item')
      await page.waitForTimeout(1200)
      await sharp(await page.screenshot()).resize({ width: 2040, withoutEnlargement: true }).webp({ quality: 86 }).toFile(join(out, `${scene.name}-${theme}.webp`))
      await page.close()
      console.log(scene.name, theme)
    }
  }
} finally {
  await browser.close()
  await server.close()
}
