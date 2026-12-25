import { computed, onBeforeUnmount, ref } from 'vue'

export type Actor = 'you' | 'claude'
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
  const step = ref(0)
  const reloads = ref(0)
  const trip = ref<Trip | null>(null)
  const timers = new Set<ReturnType<typeof setTimeout>>()
  let pendingNote: ReturnType<typeof setTimeout> | undefined
  let run = 0
  let trips = 0

  const modified = computed(() => file.value !== original)
  const nextIdea = computed(() => ideas[step.value])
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
    later(() => {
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

  function cancelPendingNote() {
    if (!pendingNote) return
    clearTimeout(pendingNote)
    timers.delete(pendingNote)
    pendingNote = undefined
  }

  function noteChanged() {
    cancelPendingNote()
    pendingNote = later(() => {
      pendingNote = undefined
      travel('file', () => saveFile(note.value, 'you'))
    }, syncDelay)
  }

  function claudeWrites(line: string) {
    cancelPendingNote()
    saveFile(withLine(note.value, line), 'claude')
    travel('note', () => {
      note.value = withLine(note.value, line)
      if (note.value !== file.value) noteChanged()
    })
  }

  function pause(delay: number, current: number) {
    return new Promise<void>((resolve, reject) => later(() => (current === run ? resolve() : reject(new Cancelled())), delay))
  }

  async function askClaude(current = run) {
    const idea = nextIdea.value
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
      step.value += 1
      claudeWrites(idea.line)
      await pause(500, current)
    } finally {
      if (current === run) working.value = false
    }
  }

  function clearTimers() {
    timers.forEach(clearTimeout)
    timers.clear()
    pendingNote = undefined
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
    step.value = 0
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
        await askClaude(current)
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

  function focusNote() {
    takeOver()
    touched.value = true
    active.value = 'you'
  }

  function ask() {
    takeOver()
    touched.value = true
    return guard(() => askClaude())
  }

  onBeforeUnmount(stop)

  return {
    original, note, file, modified, playing, touched, syncing, working, active, author, prompt, answer, nextIdea, reloads,
    vimMessage, trip, noteChanged, focusNote, ask, play, stop, reset,
  }
}
