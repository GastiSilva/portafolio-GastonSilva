import { useEffect, useRef, useState } from 'react'
import { generateNebula, bandCenterY } from '../lib/nebula'

const TEXTURE_W = 480
const TEXTURE_H = 300
const PARALLAX_DEPTH = 16
const STAR_LINK_RADIUS = 130

// Star colors by temperature: mostly white, some blue-white, a few warm.
const STAR_TINTS = [
  { rgb: '255, 255, 255', weight: 0.55 },
  { rgb: '206, 222, 255', weight: 0.25 },
  { rgb: '170, 196, 255', weight: 0.1 },
  { rgb: '255, 232, 205', weight: 0.1 },
]

function pickTint() {
  let r = Math.random()
  for (const tint of STAR_TINTS) {
    if ((r -= tint.weight) <= 0) return tint.rgb
  }
  return STAR_TINTS[0].rgb
}

function gaussian() {
  return Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random())
}

function makeGlowSprite() {
  const size = 48
  const sprite = document.createElement('canvas')
  sprite.width = size
  sprite.height = size
  const ctx = sprite.getContext('2d')
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  g.addColorStop(0, 'rgba(255, 255, 255, 0.9)')
  g.addColorStop(0.12, 'rgba(220, 232, 255, 0.45)')
  g.addColorStop(0.4, 'rgba(160, 190, 255, 0.08)')
  g.addColorStop(1, 'rgba(160, 190, 255, 0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  return sprite
}

function paint(canvas, pixels) {
  canvas.width = TEXTURE_W
  canvas.height = TEXTURE_H
  canvas.getContext('2d').putImageData(new ImageData(pixels, TEXTURE_W, TEXTURE_H), 0, 0)
}

export default function NebulaBackground() {
  const starsRef = useRef(null)
  const darkGasRef = useRef(null)
  const lightGasRef = useRef(null)
  const parallaxRefs = useRef([])
  const mouse = useRef({ x: -9999, y: -9999 })
  const [ready, setReady] = useState(false)

  // Gas texture: generated once, after the first paint so it never blocks it.
  useEffect(() => {
    const id = setTimeout(() => {
      const { dark, light } = generateNebula(TEXTURE_W, TEXTURE_H)
      paint(darkGasRef.current, dark)
      paint(lightGasRef.current, light)
      setReady(true)
    }, 30)
    return () => clearTimeout(id)
  }, [])

  // Stars, mouse constellation lines and comets (dark theme only).
  useEffect(() => {
    const canvas = starsRef.current
    const ctx = canvas.getContext('2d')
    const glow = makeGlowSprite()
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let animationId = null
    const stars = []
    const comets = []

    function init() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      stars.length = 0
      const count = Math.floor((width * height) / 2600)
      for (let i = 0; i < count; i++) {
        const x = Math.random() * width
        // A third of the stars cluster along the nebula band, like a real star field.
        const y =
          i % 3 === 0
            ? (bandCenterY(x / width) + gaussian() * 0.16) * height
            : Math.random() * height
        const bright = Math.random() < 0.025
        stars.push({
          x,
          y,
          radius: bright ? 1 + Math.random() * 0.7 : 0.25 + Math.pow(Math.random(), 3) * 1.1,
          bright,
          tint: bright ? '255, 255, 255' : pickTint(),
          baseAlpha: Math.random() * 0.45 + 0.35,
          twinkleSpeed: Math.random() * 0.018 + 0.004,
          phase: Math.random() * Math.PI * 2,
        })
      }
    }

    function maybeSpawnComet() {
      if (comets.length >= 1 || Math.random() > 0.0018) return
      const fromLeft = Math.random() > 0.5
      const angle = fromLeft ? Math.PI / 8 + Math.random() * 0.2 : Math.PI - Math.PI / 8 - Math.random() * 0.2
      const speed = 6 + Math.random() * 4
      comets.push({
        x: fromLeft ? -50 : width + 50,
        y: Math.random() * height * 0.5,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
      })
    }

    let t = 0
    function draw() {
      animationId = reduceMotion ? null : requestAnimationFrame(draw)
      if (!document.documentElement.classList.contains('dark')) return
      t += 1
      ctx.clearRect(0, 0, width, height)

      for (const star of stars) {
        const alpha = Math.max(star.baseAlpha + Math.sin(t * star.twinkleSpeed + star.phase) * 0.28, 0)
        if (star.bright) {
          const size = 18 + star.radius * 8
          ctx.globalAlpha = 0.55 + alpha * 0.45
          ctx.drawImage(glow, star.x - size / 2, star.y - size / 2, size, size)
          ctx.globalAlpha = 1
        }
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${star.tint}, ${alpha})`
        ctx.fill()
      }

      const mx = mouse.current.x
      const my = mouse.current.y
      if (mx > -1000) {
        for (const star of stars) {
          const dx = star.x - mx
          const dy = star.y - my
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < STAR_LINK_RADIUS) {
            ctx.beginPath()
            ctx.moveTo(mx, my)
            ctx.lineTo(star.x, star.y)
            ctx.strokeStyle = `rgba(170, 205, 255, ${(1 - dist / STAR_LINK_RADIUS) * 0.3})`
            ctx.lineWidth = 0.6
            ctx.stroke()
          }
        }
      }

      if (reduceMotion) return
      maybeSpawnComet()
      for (let i = comets.length - 1; i >= 0; i--) {
        const comet = comets[i]
        comet.x += comet.vx
        comet.y += comet.vy
        comet.life -= 0.012
        const tailX = comet.x - comet.vx * 7
        const tailY = comet.y - comet.vy * 7
        const gradient = ctx.createLinearGradient(comet.x, comet.y, tailX, tailY)
        gradient.addColorStop(0, `rgba(235, 242, 255, ${Math.max(comet.life, 0)})`)
        gradient.addColorStop(1, 'rgba(235, 242, 255, 0)')
        ctx.beginPath()
        ctx.moveTo(comet.x, comet.y)
        ctx.lineTo(tailX, tailY)
        ctx.strokeStyle = gradient
        ctx.lineWidth = 1.4
        ctx.stroke()
        if (comet.life <= 0 || comet.x < -100 || comet.x > width + 100 || comet.y > height + 100) {
          comets.splice(i, 1)
        }
      }
    }

    function restart() {
      init()
      if (reduceMotion) draw()
    }

    init()
    draw()
    window.addEventListener('resize', restart)
    // With reduced motion the stars are drawn once, so redraw on theme switch.
    const observer = new MutationObserver(() => reduceMotion && draw())
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => {
      window.removeEventListener('resize', restart)
      observer.disconnect()
      if (animationId) cancelAnimationFrame(animationId)
    }
  }, [])

  // Mouse: constellation lines and a gentle parallax on the gas.
  useEffect(() => {
    let rafId = null
    const target = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }

    function handleMouseMove(e) {
      mouse.current.x = e.clientX
      mouse.current.y = e.clientY
      target.x = (e.clientX / window.innerWidth - 0.5) * 2
      target.y = (e.clientY / window.innerHeight - 0.5) * 2
    }

    function handleMouseLeave() {
      mouse.current.x = -9999
      mouse.current.y = -9999
    }

    function step() {
      current.x += (target.x - current.x) * 0.04
      current.y += (target.y - current.y) * 0.04
      const transform = `translate3d(${-current.x * PARALLAX_DEPTH}px, ${-current.y * PARALLAX_DEPTH}px, 0)`
      parallaxRefs.current.forEach((el) => el && (el.style.transform = transform))
      rafId = requestAnimationFrame(step)
    }

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)
    rafId = requestAnimationFrame(step)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
      cancelAnimationFrame(rafId)
    }
  }, [])

  const gasClass = `nebula-gas absolute h-full w-full object-cover transition-opacity duration-[1800ms] ${
    ready ? 'opacity-100' : 'opacity-0'
  }`

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#fafcfb] dark:hidden">
        <div ref={(el) => (parallaxRefs.current[0] = el)} className="absolute -inset-[6%]">
          <canvas ref={lightGasRef} className={gasClass} />
        </div>
      </div>

      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 hidden overflow-hidden bg-[#03040a] dark:block">
        <div ref={(el) => (parallaxRefs.current[1] = el)} className="absolute -inset-[6%]">
          <canvas ref={darkGasRef} className={gasClass} />
        </div>
        {/* Soft vignette keeps the edges deep and the text area calm. */}
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse 120% 90% at 50% 45%, rgba(3,4,10,0) 55%, rgba(3,4,10,0.7) 100%)' }}
        />
        <canvas ref={starsRef} className="absolute inset-0" />
      </div>
    </>
  )
}
