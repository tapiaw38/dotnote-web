export type Plan = {
  id: string
  name: string
  description: string
  entitlements: string[]
  price_usd_micro: number
  storage_quota_bytes: number
  ai_allowance_micro_usd: number
}

const endpoint = 'https://api.dotnoteapp.com/plans'
const megabyte = 1024 * 1024

let pending: Promise<Plan[]> | undefined

async function request(): Promise<Plan[]> {
  const response = await fetch(endpoint, { signal: AbortSignal.timeout(10_000) })
  if (!response.ok) throw new Error(`plans: ${response.status}`)
  const { data } = (await response.json()) as { data: Plan[] }
  return data
}

export function loadPlans() {
  pending ??= request().catch((error) => {
    pending = undefined
    throw error
  })
  return pending
}

const usd = (micro: number) => `USD ${(micro / 1_000_000).toFixed(2)}`

function size(bytes: number) {
  const unit = bytes < 1024 * megabyte ? 'MB' : 'GB'
  const value = bytes / (unit === 'MB' ? megabyte : 1024 * megabyte)
  return `${value.toLocaleString('en-US', { maximumFractionDigits: 1 })} ${unit}`
}

export const price = (plan: Plan) => (plan.price_usd_micro ? `${usd(plan.price_usd_micro)} a month` : 'Free for one month')

export function features(plan: Plan) {
  const items: string[] = []
  if (plan.entitlements.includes('sync')) items.push(`${size(plan.storage_quota_bytes)} of Cloud Sync`)
  if (plan.entitlements.includes('ai')) items.push(`${usd(plan.ai_allowance_micro_usd)} of Dotnote AI${plan.price_usd_micro ? ' every month' : ''}`)
  return items
}
