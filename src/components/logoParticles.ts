export type Particle = {
  x: number
  y: number
  startX: number
  startY: number
  delay: number
  turn: number
  radius: number
  color: string
  offsetX: number
  offsetY: number
  speedX: number
  speedY: number
}

export type Scene = { width: number; height: number; centerX: number; centerY: number; size: number }

const gridGap = 24
const logoContent = { left: 60, top: 56, size: 398 }
const formTime = 1700
const maxDelay = 900
const pushRadius = 92
const stiffness = 0.055
const friction = 0.86

export const formationTime = formTime + maxDelay

function samplePixels(logo: HTMLImageElement, size: number) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const context = canvas.getContext('2d', { willReadFrequently: true })
  if (!context) return null
  const scale = size / logoContent.size
  context.drawImage(logo, -logoContent.left * scale, -logoContent.top * scale, 512 * scale, 512 * scale)
  return context.getImageData(0, 0, size, size).data
}

export function createParticles(logo: HTMLImageElement, scene: Scene): Particle[] {
  const size = Math.round(scene.size)
  const pixels = samplePixels(logo, size)
  if (!pixels) return []
  const step = Math.max(6, size / 46)
  const particles: Particle[] = []
  const columns = Math.floor(scene.width / gridGap)
  const rows = Math.floor(scene.height / gridGap)
  let odd = false
  for (let y = step / 2; y < size; y += step * 0.866, odd = !odd) {
    for (let x = odd ? step : step / 2; x < size; x += step) {
      const index = (Math.floor(y) * size + Math.floor(x)) * 4
      if (pixels[index + 3] < 200) continue
      const dx = x - size / 2
      const dy = y - size / 2
      const angle = (Math.atan2(dy, dx) + Math.PI) / (2 * Math.PI)
      particles.push({
        x: scene.centerX + dx,
        y: scene.centerY + dy,
        startX: (Math.floor(Math.random() * columns) + 0.5) * gridGap,
        startY: (Math.floor(Math.random() * rows) + 0.5) * gridGap,
        delay: angle * maxDelay * 0.75 + Math.random() * maxDelay * 0.25,
        turn: 1.1 + Math.random() * 0.9,
        radius: step * (0.3 + Math.random() * 0.12),
        color: `rgb(${pixels[index]} ${pixels[index + 1]} ${pixels[index + 2]})`,
        offsetX: 0,
        offsetY: 0,
        speedX: 0,
        speedY: 0,
      })
    }
  }
  return particles
}

const ease = (value: number) => 1 - Math.pow(1 - value, 4)

export function placeAt(particle: Particle, scene: Scene, elapsed: number) {
  const progress = ease(Math.min(1, Math.max(0, (elapsed - particle.delay) / formTime)))
  if (progress === 1) return { x: particle.x + particle.offsetX, y: particle.y + particle.offsetY, progress }
  const left = 1 - progress
  const x = particle.startX + (particle.x - particle.startX) * progress - scene.centerX
  const y = particle.startY + (particle.y - particle.startY) * progress - scene.centerY
  const angle = particle.turn * Math.sin(progress * Math.PI) * left
  return {
    x: scene.centerX + x * Math.cos(angle) - y * Math.sin(angle) + particle.offsetX,
    y: scene.centerY + x * Math.sin(angle) + y * Math.cos(angle) + particle.offsetY,
    progress,
  }
}

export function push(particle: Particle, pointer: { x: number; y: number } | null) {
  if (pointer) {
    const dx = particle.x + particle.offsetX - pointer.x
    const dy = particle.y + particle.offsetY - pointer.y
    const distance = Math.hypot(dx, dy) || 1
    if (distance < pushRadius) {
      const force = (1 - distance / pushRadius) * 3.4
      particle.speedX += (dx / distance) * force
      particle.speedY += (dy / distance) * force
    }
  }
  particle.speedX = (particle.speedX - particle.offsetX * stiffness) * friction
  particle.speedY = (particle.speedY - particle.offsetY * stiffness) * friction
  particle.offsetX += particle.speedX
  particle.offsetY += particle.speedY
  return Math.abs(particle.speedX) + Math.abs(particle.speedY) + Math.abs(particle.offsetX) + Math.abs(particle.offsetY)
}

export function burst(particles: Particle[], scene: Scene) {
  for (const particle of particles) {
    const dx = particle.x - scene.centerX
    const dy = particle.y - scene.centerY
    const distance = Math.hypot(dx, dy) || 1
    const force = 9 + Math.random() * 13
    particle.speedX += (dx / distance) * force - (dy / distance) * force * 0.7
    particle.speedY += (dy / distance) * force + (dx / distance) * force * 0.7
  }
}
