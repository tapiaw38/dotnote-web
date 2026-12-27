import { computed, onBeforeUnmount, ref } from 'vue'

export type Actor = 'you' | 'claude' | 'vim'
export type Trip = { id: number; to: 'file' | 'note' }

const original = `# Dark mode

## Decision

Follow the system theme.

- Keep the logo colours
`

const ideas = [
  { ask: 'Add a fade between themes', line: '- Fade between themes' },
  { ask: 'Cover reduced motion', line: '- Skip the fade with reduced motion' },
  { ask: 'Say how we test it', line: '- Check contrast in both themes' },
]

const syncDelay = 900
const travelTime = 650

class Cancelled extends Error {}

const withLine = (text: string, line: string) => `${text}${text === '' || text.endsWith('\n') ? '' : '\n'}${line}\n`
const describe = (text: string) => `"design.md" ${text.replace(/\n$/, '').split('\n').length}L`

export function useLiveSync() {
  const note = ref(original)
  const file = ref(original)
  const playing = ref(false)
  const touched = ref(false)
  const syncing = ref(false)
  const working = ref(false)
  const active = ref<Actor | null>(null)
  const author = ref<Actor | null>(null)
  const prompt = ref('')
  const answer = ref('')
  const reloads = ref(0)
  const trip = ref<Trip | null>(null)
  const timers = new Set<ReturnType<typeof setTimeout>>()
  let debounce: ReturnType<typeof setTimeout> | undefined
  let flight: ReturnType<typeof setTimeout> | undefined
  let newest: 'note' | 'file' = 'note'
  let run = 0
  let trips = 0

  const modified = computed(() => file.value !== original)
  const requests = computed(() => {
    const lines = file.value.split('\n')
    return ideas.map((idea) => ({ ...idea, done: lines.includes(idea.line) }))
  })
  const vimMessage = computed(() => describe(file.value))

  function later(task: () => void, delay: number) {
    const timer = setTimeout(() => {
      timers.delete(timer)
      task()
    }, delay)
    timers.add(timer)
    return timer
  }

  function travel(to: Trip['to'], arrive: () => void) {
    syncing.value = true
    trip.value = { id: ++trips, to }
    return later(() => {
      syncing.value = false
      trip.value = null
      arrive()
    }, travelTime)
  }

  function saveFile(text: string, by: Actor) {
    if (text === file.value) return
    file.value = text
    author.value = by
    reloads.value += 1
  }

  function cancelSync() {
    for (const timer of [debounce, flight]) {
      if (!timer) continue
      clearTimeout(timer)
      timers.delete(timer)
    }
    if (flight) {
      syncing.value = false
      trip.value = null
    }
    debounce = flight = undefined
  }

  function deliver() {
    if (newest === 'note') saveFile(note.value, 'you')
    else note.value = file.value
  }

  function scheduleSync(from: typeof newest) {
    cancelSync()
    newest = from
    debounce = later(() => {
      debounce = undefined
      flight = travel(from === 'note' ? 'file' : 'note', () => {
        flight = undefined
        deliver()
      })
    }, syncDelay)
  }

  const noteChanged = () => scheduleSync('note')

  function fileChanged() {
    author.value = 'vim'
    scheduleSync('file')
  }

  // Switching panes saves first, so the other side never edits stale text.
  function flush() {
    if (!debounce && !flight) return
    cancelSync()
    deliver()
  }

  function claudeWrites(line: string) {
    const latest = newest === 'note' ? note.value : file.value
    cancelSync()
    saveFile(withLine(latest, line), 'claude')
    newest = 'file'
    travel('note', () => {
      if (newest === 'file') {
        note.value = file.value
        return
      }
      note.value = withLine(note.value, line)
      noteChanged()
    })
  }

  function pause(delay: number, current: number) {
    return new Promise<void>((resolve, reject) => later(() => (current === run ? resolve() : reject(new Cancelled())), delay))
  }

  async function askClaude(idea: (typeof ideas)[number] | undefined = requests.value.find((request) => !request.done), current = run) {
    if (!idea || working.value) return
    working.value = true
    active.value = 'claude'
    prompt.value = ''
    answer.value = ''
    try {
      for (const letter of idea.ask) {
        prompt.value += letter
        await pause(24, current)
      }
      await pause(700, current)
      answer.value = 'Update(design.md)'
      claudeWrites(idea.line)
      await pause(500, current)
    } finally {
      if (current === run) working.value = false
    }
  }

  function clearTimers() {
    timers.forEach(clearTimeout)
    timers.clear()
    debounce = flight = undefined
    syncing.value = false
    working.value = false
    trip.value = null
  }

  function reset() {
    clearTimers()
    note.value = original
    file.value = original
    active.value = null
    author.value = null
    prompt.value = ''
    answer.value = ''
    newest = 'note'
  }

  async function guard(task: () => Promise<void>) {
    try {
      await task()
    } catch (error) {
      if (!(error instanceof Cancelled)) throw error
    }
  }

  function play() {
    const current = ++run
    touched.value = false
    playing.value = true
    return guard(async () => {
      for (;;) {
        reset()
        await pause(1200, current)
        active.value = 'you'
        for (const letter of '- Remember the last choice\n') {
          note.value += letter
          noteChanged()
          await pause(38 + Math.random() * 34, current)
        }
        await pause(syncDelay + travelTime + 1700, current)
        await askClaude(undefined, current)
        await pause(5200, current)
      }
    })
  }

  function stop() {
    run += 1
    playing.value = false
    clearTimers()
  }

  function takeOver() {
    if (!playing.value) return
    stop()
    note.value = file.value
  }

  function focus(pane: 'you' | 'vim') {
    takeOver()
    flush()
    touched.value = true
    active.value = pane
  }

  function ask(request: (typeof ideas)[number]) {
    takeOver()
    touched.value = true
    return guard(() => askClaude(request))
  }

  onBeforeUnmount(stop)

  return {
    original, note, file, modified, playing, touched, syncing, working, active, author, prompt, answer, requests, reloads,
    vimMessage, trip, noteChanged, fileChanged, focus, ask, play, stop, reset,
  }
}
