import { existsSync, mkdirSync, readdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { chromium } from 'playwright-core'
import { resolveConfig } from 'vite'
import { headerProblems, panelProblems, tableProblems } from './layout.mjs'
import { serve } from './pages-server.mjs'

const out = process.env.SHOTS_DIR ?? '/tmp/dotnote-web'
mkdirSync(out, { recursive: true })
const cache = join(homedir(), '.cache/ms-playwright')
const executablePath = process.env.CHROME ?? readdirSync(cache).filter((name) => /^chromium-\d+$/.test(name)).sort().reverse().map((name) => join(cache, name, 'chrome-linux64/chrome')).find(existsSync)
const { base: root, build } = await resolveConfig({}, 'build')
const server = await serve(build.outDir, root)
const releaseHeaders = { 'access-control-allow-origin': '*' }
const plans = 'https://api.dotnoteapp.com/plans'
const plansFixture = { data: [
  { id: 'free', name: 'Free', entitlements: ['sync', 'ai'], price_usd_micro: 0, storage_quota_bytes: 262144000, ai_allowance_micro_usd: 2000000 },
  { id: 'sync', name: 'Cloud Sync', entitlements: ['sync'], price_usd_micro: 4000000, storage_quota_bytes: 10737418240, ai_allowance_micro_usd: 0 },
  { id: 'ai', name: 'Dotnote AI', entitlements: ['ai'], price_usd_micro: 4000000, storage_quota_bytes: 0, ai_allowance_micro_usd: 4000000 },
  { id: 'combo', name: 'Sync + AI', entitlements: ['sync', 'ai'], price_usd_micro: 7000000, storage_quota_bytes: 10737418240, ai_allowance_micro_usd: 4000000 },
] }
const origin = `http://127.0.0.1:${server.address().port}`
const base = origin + root
const chrome = await chromium.launch({ executablePath, args: ['--no-sandbox'] })
const browser = {
  newPage: async (options) => {
    const page = await chrome.newPage(options)
    await page.route(plans, (route) => route.fulfill({ json: plansFixture, headers: releaseHeaders }))
    await page.route(releases, (route) => route.fulfill({ json: releasesFixture, headers: releaseHeaders }))
    return page
  },
  close: () => chrome.close(),
}
let problems = 0
const fail = (text) => { problems += 1; console.log('FAIL', text) }

const watch = (page, path) => {
  page.on('response', (response) => response.status() >= 400 && fail(`${path}: ${response.status()} ${response.url()}`))
  page.on('request', (request) => request.url().startsWith(origin) && !request.url().startsWith(base) && fail(`${path}: outside ${root}: ${request.url()}`))
}

const release = 'https://api.github.com/repos/tapiaw38/dotnote/releases/latest'
const releaseFixture = { tag_name: 'v0.7.0' }
const releases = 'https://api.github.com/repos/tapiaw38/dotnote/releases?per_page=100'
const apkRelease = (version, draft = false) => ({ tag_name: `android-v${version}`, draft, html_url: `https://github.com/tapiaw38/dotnote/releases/tag/android-v${version}`, assets: [`dotnote-android-${version}.apk.sha256`, `dotnote-android-${version}.apk`].map((name) => ({ name, browser_download_url: `https://github.com/tapiaw38/dotnote/releases/download/android-v${version}/${name}` })) })
const releasesFixture = [{ ...releaseFixture, draft: false, html_url: '', assets: [] }, apkRelease('9.9.9', true), apkRelease('0.3.0'), apkRelease('0.2.0')]
const links = new Set([root])
for (const path of links) {
  const page = await browser.newPage()
  page.on('console', (message) => message.type() === 'error' && fail(`${path}: ${message.text()}`))
  page.on('pageerror', (error) => fail(`${path}: ${error.message}`))
  watch(page, path)
  await page.route(release, (route) => route.fulfill({ json: releaseFixture, headers: releaseHeaders }))
  const response = await page.goto(origin + path)
  if (!response.ok()) fail(`${path}: ${response.status()}`)
  const found = await page.$$eval('a[href^="/"]', (anchors) => anchors.map((anchor) => anchor.getAttribute('href').split('#')[0]))
  found.forEach((href) => (href.startsWith(root) ? links.add(href) : fail(`${path}: link outside ${root}: ${href}`)))
  await page.evaluate(() => Promise.all([...document.images].map((image) => ((image.loading = 'eager'), image.decode().catch(() => {})))))
  const broken = await page.$$eval('img', (images) => images.filter((image) => !image.naturalWidth).map((image) => image.src))
  broken.forEach((source) => fail(`${path}: broken image ${source}`))
  if ((await page.locator('h1').count()) !== 1) fail(`${path}: needs one h1`)
  if (path !== `${root}404` && (await page.title()).includes('not found')) fail(`${path}: not found page`)
  for (const width of [320, 360, 375, 768, 1280]) {
    await page.setViewportSize({ width, height: 800 })
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    if (overflow > 0) fail(`${path}: overflows ${overflow}px at ${width}`)
    const found = [...(await page.evaluate(headerProblems)), ...(await page.evaluate(tableProblems))]
    found.forEach((problem) => fail(`${path} at ${width}: ${problem}`))
  }
  await page.close()
}
console.log('pages', links.size, 'under', root)

for (const available of [true, false]) {
  const page = await browser.newPage()
  await page.route(release, (route) => route.fulfill(available
    ? { json: releaseFixture, headers: releaseHeaders }
    : { status: 503, headers: releaseHeaders }))
  const fetched = page.waitForResponse(release)
  await page.goto(`${base}docs/install`)
  await fetched
  const commands = page.locator('pre[tabindex="0"] code')
  if (available) await commands.filter({ hasText: `DOTNOTE_VERSION=${releaseFixture.tag_name.slice(1)}` }).waitFor()
  const text = await commands.allTextContents()
  if (text.length !== 2 || !text.every((command) => command.includes('DOTNOTE_VERSION') === available))
    fail(`install: incorrect version pin with GitHub ${available ? 'available' : 'unavailable'}`)
  await page.close()
}

for (const [name, answer, text, href] of [
  ['available', { json: releasesFixture, headers: releaseHeaders }, 'dotnote-android-0.3.0.apk', apkRelease('0.3.0').assets[1].browser_download_url],
  ['unavailable', { status: 503, headers: releaseHeaders }, 'Android beta releases', 'https://github.com/tapiaw38/dotnote/releases?q=android-v&expanded=true'],
]) {
  const page = await browser.newPage()
  await page.route(releases, (route) => route.fulfill(answer))
  const fetched = page.waitForResponse(releases)
  await page.goto(`${base}docs/android`)
  await fetched
  const link = page.getByRole('link', { name: text, exact: true })
  await link.waitFor()
  if ((await link.getAttribute('href')) !== href) fail(`android: wrong download with GitHub ${name}`)
  await page.close()
}

for (const [name, answer, expected] of [
  ['available', { json: plansFixture, headers: releaseHeaders }, ['250 MB of Cloud Sync', '10 GB of Cloud Sync', 'USD 7.00 a month', 'Free for one month']],
  ['unavailable', { status: 503, headers: releaseHeaders }, ['could not be loaded']],
]) {
  const page = await browser.newPage()
  await page.route(plans, (route) => route.fulfill(answer))
  for (const path of ['', 'docs/account']) {
    await page.goto(base + path)
    await page.locator('.plans', { hasText: expected[0] }).waitFor()
    const text = await page.locator('.plans').innerText()
    expected.filter((part) => !text.includes(part)).forEach((part) => fail(`${path || 'home'}: plans ${name}, missing ${part}`))
  }
  await page.close()
}

const hovered = await browser.newPage({ viewport: { width: 1400, height: 900 } })
await hovered.route(release, (route) => route.fulfill({ json: releaseFixture, headers: releaseHeaders }))
await hovered.goto(base)
await hovered.waitForTimeout(3500)
const orbit = await hovered.locator('.orbit').boundingBox()
const logoFrame = () => hovered.evaluate(() => document.querySelector('.orbit canvas').toDataURL())
let stuck = 0
for (let move = 0; move < 6; move += 1) {
  const before = await logoFrame()
  await hovered.mouse.move(orbit.x + orbit.width * (0.3 + move * 0.08), orbit.y + orbit.height / 2)
  await hovered.waitForTimeout(120)
  if ((await logoFrame()) === before) stuck += 1
}
if (stuck) fail(`home: logo particles ignored ${stuck} of 6 hovers`)
await hovered.close()

const missing = await browser.newPage()
missing.on('pageerror', (error) => fail(`404.html: ${error.message}`))
missing.on('request', (request) => request.url().startsWith(origin) && !request.url().startsWith(base) && fail(`404.html: outside ${root}: ${request.url()}`))
missing.on('response', (response) => response.status() >= 400 && !response.url().endsWith('/no/such/page') && fail(`404.html: ${response.status()} ${response.url()}`))
const lost = await missing.goto(`${base}no/such/page`)
if (lost.status() !== 404) fail(`404.html: status ${lost.status()}`)
await missing.waitForLoadState('networkidle')
if (!(await missing.title()).includes('not found')) fail('404.html: not the not found page')
const home = await missing.locator('a.brand').getAttribute('href')
if (home !== root) fail(`404.html: home link is ${home}`)
await missing.close()

const seek = (page, time) => page.evaluate((time) => document.getAnimations().forEach((animation) => { animation.pause(); const { duration, delay } = animation.effect.getTiming(); animation.currentTime = delay + (time % duration) }), time)

for (const width of [320, 375, 390, 1360]) {
  const page = await browser.newPage({ viewport: { width, height: 900 } })
  for (const path of ['', 'docs/openspec', 'docs/cloud-sync', 'docs/android', 'docs/terminal']) {
    await page.goto(base + path)
    await page.evaluate(() => document.fonts.ready)
    const found = new Set()
    for (let time = 0; time < 18000; time += 500) {
      await seek(page, time)
      for (const problem of await page.evaluate(panelProblems)) found.add(problem)
    }
    found.forEach((problem) => fail(`${root}${path} at ${width}: ${problem}`))
  }
  await page.close()
}

for (const [width, theme] of [320, 375, 1360].flatMap((width) => [[width, 'light'], [width, 'dark']])) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, colorScheme: theme })
  await page.goto(base)
  await page.evaluate(() => document.querySelectorAll('img').forEach((image) => (image.loading = 'eager')))
  await page.waitForTimeout(500)
  await seek(page, 15500)
  await page.screenshot({ path: join(out, `home-${width}-${theme}.png`), fullPage: true })
  for (const time of [2000, 4000, 7700, 10600, 14000]) {
    await seek(page, time)
    await page.locator('div.flow').screenshot({ path: join(out, `flow-${width}-${theme}-${time}.png`) })
    for (const name of ['demo', 'suggest', 'live']) await page.locator(`div.${name}`).screenshot({ path: join(out, `${name}-${width}-${theme}-${time}.png`) })
  }
  for (const name of ['install', 'terminal', 'shortcuts', 'agents', 'data', 'search', 'links', 'export', 'http-api', 'openspec', 'cloud-sync', 'account', 'android']) {
    await page.goto(`${base}docs/${name}`)
    await page.screenshot({ path: join(out, `${name}-${width}-${theme}.png`), fullPage: true })
  }
  await page.close()
}
await browser.close()
server.close()
console.log(problems ? `${problems} problems` : 'ok')
process.exit(problems ? 1 : 0)
