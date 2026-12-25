import { existsSync, mkdirSync, readdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { chromium } from 'playwright-core'
import { preview } from 'vite'

const out = process.env.SHOTS_DIR ?? '/tmp/dotnote-web'
mkdirSync(out, { recursive: true })
const cache = join(homedir(), '.cache/ms-playwright')
const executablePath = process.env.CHROME ?? readdirSync(cache).filter((name) => /^chromium-\d+$/.test(name)).sort().reverse().map((name) => join(cache, name, 'chrome-linux64/chrome')).find(existsSync)
const server = await preview({ preview: { port: 0, host: '127.0.0.1' }, logLevel: 'error' })
const base = `http://127.0.0.1:${server.httpServer.address().port}`
const browser = await chromium.launch({ executablePath, args: ['--no-sandbox'] })
let problems = 0
const fail = (text) => { problems += 1; console.log('FAIL', text) }

const links = new Set(['/'])
for (const path of links) {
  const page = await browser.newPage()
  page.on('console', (message) => message.type() === 'error' && fail(`${path}: ${message.text()}`))
  page.on('pageerror', (error) => fail(`${path}: ${error.message}`))
  const response = await page.goto(base + path)
  if (!response.ok()) fail(`${path}: ${response.status()}`)
  const found = await page.$$eval('a[href^="/"]', (anchors) => anchors.map((anchor) => anchor.getAttribute('href').split('#')[0]))
  found.forEach((href) => links.add(href))
  if ((await page.locator('h1').count()) !== 1) fail(`${path}: needs one h1`)
  if (path !== '/404' && (await page.title()).includes('not found')) fail(`${path}: not found page`)
  for (const width of [360, 768, 1280]) {
    await page.setViewportSize({ width, height: 800 })
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    if (overflow > 0) fail(`${path}: overflows ${overflow}px at ${width}`)
  }
  await page.close()
}
console.log('pages', links.size)

for (const [width, theme] of [[1360, 'light'], [1360, 'dark'], [390, 'light']]) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, colorScheme: theme })
  await page.goto(base)
  const seek = (time) => page.evaluate((time) => document.getAnimations().forEach((animation) => { animation.pause(); const { duration, delay } = animation.effect.getTiming(); animation.currentTime = delay + (time % duration) }), time)
  await page.evaluate(() => document.querySelectorAll('img').forEach((image) => (image.loading = 'eager')))
  await page.waitForTimeout(500)
  await seek(15500)
  await page.screenshot({ path: join(out, `home-${width}-${theme}.png`), fullPage: true })
  for (const time of [2700, 7700, 8000, 10600, 11800, 12600, 14000, 17800]) {
    await seek(time)
    await page.locator('.flow').screenshot({ path: join(out, `flow-${width}-${theme}-${time}.png`) })
    for (const name of ['demo', 'spec', 'suggest']) await page.locator(`div.${name}`).screenshot({ path: join(out, `${name}-${width}-${theme}-${time}.png`) })
  }
  await page.goto(`${base}/docs/agents`)
  await page.screenshot({ path: join(out, `docs-${width}-${theme}.png`) })
  await page.close()
}
await browser.close()
await server.close()
console.log(problems ? `${problems} problems` : 'ok')
process.exit(problems ? 1 : 0)
