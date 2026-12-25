const latestRelease = 'https://api.github.com/repos/tapiaw38/dotnote/releases/latest'
const storageKey = 'latest-version'
const maxAge = 2 * 60 * 1000

type Cached = { version: string; checkedAt: number }

let pending: Promise<string | undefined> | undefined

function read(): Cached | undefined {
  try {
    const cached = JSON.parse(localStorage.getItem(storageKey) ?? 'null') as Cached | null
    return cached && /^\d+\.\d+\.\d+$/.test(cached.version) ? cached : undefined
  } catch {
    return undefined
  }
}

function write(cached: Cached) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(cached))
  } catch {
    return
  }
}

async function request() {
  try {
    const response = await fetch(latestRelease)
    if (!response.ok) return undefined
    const release = (await response.json()) as { tag_name?: string }
    return /^v(\d+\.\d+\.\d+)$/.exec(release.tag_name ?? '')?.[1]
  } catch {
    return undefined
  }
}

async function refresh(stale?: Cached) {
  const version = await request()
  if (!version) return stale?.version
  write({ version, checkedAt: Date.now() })
  return version
}

export function latestVersion() {
  const cached = read()
  if (cached && Date.now() - cached.checkedAt < maxAge) return Promise.resolve(cached.version)
  pending ??= refresh(cached).finally(() => (pending = undefined))
  return pending
}
