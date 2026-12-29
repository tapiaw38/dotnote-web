<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { burst, createParticles, formationTime, placeAt, push } from './logoParticles'
import type { Particle, Scene } from './logoParticles'

const slot = ref<HTMLElement | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)
const logo = `${import.meta.env.BASE_URL}logo.svg`
const frameTime = 1000 / 60

let context: CanvasRenderingContext2D | null = null
let image: HTMLImageElement | undefined
let particles: Particle[] = []
let scene: Scene = { width: 0, height: 0, centerX: 0, centerY: 0, size: 0 }
let pointer: { x: number; y: number } | null = null
let elapsed = 0
let last = 0
let frame = 0
let visible = false
let still = false
let gridColor = ''
let resizing: ResizeObserver | undefined
let watching: IntersectionObserver | undefined

function draw() {
  if (!context) return
  context.clearRect(0, 0, scene.width, scene.height)
  for (const particle of particles) {
    const { x, y, progress } = placeAt(particle, scene, elapsed)
    context.globalAlpha = Math.min(1, elapsed / 350)
    context.fillStyle = progress < 0.35 ? gridColor : particle.color
    context.beginPath()
    context.arc(x, y, 1.5 + (particle.radius - 1.5) * progress, 0, Math.PI * 2)
    context.fill()
  }
}

function tick(now: number) {
  const delta = last ? Math.min(50, Math.max(0, now - last)) : frameTime
  last = now
  elapsed += delta
  let movement = 0
  const steps = Math.max(1, Math.ceil(delta / frameTime))
  for (let step = 0; step < steps; step += 1) {
    movement = 0
    for (const particle of particles) movement = Math.max(movement, push(particle, elapsed > formationTime ? pointer : null))
  }
  draw()
  const active = elapsed < formationTime || movement > 0.05
  frame = active && visible ? requestAnimationFrame(tick) : 0
}

function wake() {
  if (frame || still || !visible || !particles.length) return
  last = 0
  frame = requestAnimationFrame(tick)
}

function layout() {
  if (!slot.value || !canvas.value || !image) return
  const area = canvas.value.getBoundingClientRect()
  const place = slot.value.getBoundingClientRect()
  if (!place.width) {
    particles = []
    return
  }
  const ratio = Math.min(2, devicePixelRatio)
  canvas.value.width = Math.round(area.width * ratio)
  canvas.value.height = Math.round(area.height * ratio)
  context = canvas.value.getContext('2d')
  context?.setTransform(ratio, 0, 0, ratio, 0, 0)
  scene = {
    width: area.width,
    height: area.height,
    centerX: place.left - area.left + place.width / 2,
    centerY: place.top - area.top + place.height / 2,
    size: Math.min(place.width, place.height),
  }
  gridColor = getComputedStyle(slot.value).getPropertyValue('--field-dot')
  particles = createParticles(image, scene)
  if (still || elapsed) elapsed = formationTime
  draw()
  wake()
}

function onPointerMove(event: PointerEvent) {
  if (!canvas.value || event.pointerType === 'touch') return
  const area = canvas.value.getBoundingClientRect()
  const x = event.clientX - area.left
  const y = event.clientY - area.top
  const near = Math.hypot(x - scene.centerX, y - scene.centerY) < scene.size * 0.75
  pointer = near ? { x, y } : null
  if (near) wake()
}

function onClick() {
  if (still || elapsed < formationTime) return
  burst(particles, scene)
  wake()
}

onMounted(async () => {
  still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const loading = new Image()
  loading.src = logo
  try {
    await loading.decode()
  } catch {
    return
  }
  if (!slot.value) return
  image = loading
  layout()
  resizing = new ResizeObserver(layout)
  resizing.observe(slot.value)
  watching = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    wake()
  })
  watching.observe(slot.value)
  addEventListener('pointermove', onPointerMove, { passive: true })
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  resizing?.disconnect()
  watching?.disconnect()
  removeEventListener('pointermove', onPointerMove)
})
</script>

<template>
  <div ref="slot" class="orbit" aria-hidden="true" @click="onClick">
    <canvas ref="canvas"></canvas>
  </div>
</template>

<style scoped>
.orbit { position: relative; }
canvas { position: absolute; left: -90px; top: -150px; width: calc(100% + 330px); height: calc(100% + 330px); pointer-events: none; filter: saturate(1.3) brightness(.86); }
:global(:root[data-theme='dark'] .orbit canvas) { filter: none; }
</style>
