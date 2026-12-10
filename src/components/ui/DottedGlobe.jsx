import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

// ---- tiny deterministic value-noise, used to fake continents ----
const hash = (x, y) => {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295
}
const smooth = (t) => t * t * (3 - 2 * t)
const noise = (x, y) => {
  const xi = Math.floor(x)
  const yi = Math.floor(y)
  const u = smooth(x - xi)
  const v = smooth(y - yi)
  const a = hash(xi, yi)
  const b = hash(xi + 1, yi)
  const c = hash(xi, yi + 1)
  const d = hash(xi + 1, yi + 1)
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v
}
const fbm = (x, y) => {
  let sum = 0
  let amp = 0.5
  let f = 1
  for (let i = 0; i < 4; i++) {
    sum += amp * noise(x * f, y * f)
    f *= 2
    amp *= 0.5
  }
  return sum
}

/**
 * Halftone dotted globe that slowly rotates. Pure canvas, no assets.
 * Pauses when off-screen and renders a single frame for reduced-motion users.
 */
export default function DottedGlobe({ className }) {
  const canvasRef = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let size = 0
    let raf = 0
    let visible = true
    let rot = 0.8
    let last = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      size = rect.width
      canvas.width = Math.round(rect.width * dpr)
      canvas.height = Math.round(rect.height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw()
    }

    const draw = () => {
      ctx.clearRect(0, 0, size, size)
      const r = size / 2
      const step = Math.max(7, size / 92)
      for (let py = step / 2; py < size; py += step) {
        for (let px = step / 2; px < size; px += step) {
          const nx = (px - r) / r
          const ny = (py - r) / r
          const d2 = nx * nx + ny * ny
          if (d2 > 0.985) continue
          const z = Math.sqrt(1 - d2)
          // orthographic projection back to lon/lat so land wraps like a sphere
          const lon = Math.atan2(nx, z) + rot
          const lat = Math.asin(ny)
          const land = fbm(lon * 1.5 + 4, lat * 2.4 + 9)
          const isLand = land > 0.5
          // light falls from the upper-left
          const light = Math.min(1, Math.max(0, 0.55 + (-nx * 0.35 - ny * 0.25) + z * 0.3))
          const radius = step * (isLand ? 0.34 : 0.16) * (0.45 + z * 0.55)
          if (isLand) {
            ctx.fillStyle = `rgba(255, ${120 + light * 60}, ${50 + light * 40}, ${0.18 + light * 0.62})`
          } else {
            ctx.fillStyle = `rgba(255, 255, 255, ${0.03 + light * 0.06})`
          }
          ctx.beginPath()
          ctx.arc(px, py, radius, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    const loop = (t) => {
      raf = requestAnimationFrame(loop)
      if (!visible || t - last < 50) return // ~20fps is plenty for a slow spin
      last = t
      rot += 0.0035
      draw()
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(canvas)
    if (!reduced) raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
    }
  }, [reduced])

  return <canvas ref={canvasRef} className={className} aria-hidden />
}
