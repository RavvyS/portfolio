// The moving dots: scattered first, then tidy, then on to the next picture.
import { cells, type GlyphName } from "./glyphs"

const CHANGE_EVERY = 4000 // milliseconds between pictures, including about 2 seconds of moving
const SPLIT = 3 // each picture cell is drawn as SPLIT x SPLIT dots

type Dot = { x: number; y: number; vx: number; vy: number; tx: number; ty: number; red: boolean; wait: number }

export function startDotField(canvas: HTMLCanvasElement, stage: HTMLElement, host: HTMLElement, order: GlyphName[], cloud = false) {
  const ctx = canvas.getContext("2d")!
  const still = window.matchMedia("(prefers-reduced-motion: reduce)")
  const most = Math.max(...order.map((n) => cells(n).dots.length)) * SPLIT * SPLIT
  const dots: Dot[] = Array.from({ length: most }, () => ({ x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, red: false, wait: 0 }))
  const css = getComputedStyle(canvas)
  const ink = css.getPropertyValue("--ink").trim()
  const red = css.getPropertyValue("--red").trim()
  let shape = 0
  let w = 0
  let h = 0
  let size = 2
  let frame = 0
  let last = 0
  let onScreen = true
  let mouse: { x: number; y: number } | null = null

  function aim() {
    const g = cells(order[shape])
    const box = canvas.getBoundingClientRect()
    const s = stage.getBoundingClientRect()
    const unit = Math.min(s.width / g.w, s.height / g.h)
    const step = unit / SPLIT
    const left = s.left - box.left + (s.width - unit * g.w) / 2
    const top = s.top - box.top + (s.height - unit * g.h) / 2
    size = step * 0.36
    dots.forEach((d, i) => {
      const n = i % (g.dots.length * SPLIT * SPLIT)
      const c = g.dots[Math.floor(n / (SPLIT * SPLIT))]
      d.tx = left + c.x * unit + ((n % SPLIT) + 0.5) * step
      d.ty = top + c.y * unit + ((Math.floor(n / SPLIT) % SPLIT) + 0.5) * step
      d.red = c.red
    })
  }

  function draw() {
    ctx.clearRect(0, 0, w, h)
    for (const isRed of [false, true]) {
      ctx.fillStyle = isRed ? red : ink
      ctx.beginPath()
      for (const d of dots) {
        if (d.red !== isRed) continue
        ctx.moveTo(d.x + size, d.y)
        ctx.arc(d.x, d.y, size, 0, 7)
      }
      ctx.fill()
    }
  }

  function tick(now: number) {
    const dt = Math.min(2, (now - last) / 16.7 || 1)
    last = now
    let busy = false
    for (const d of dots) {
      if (d.wait > 0) {
        d.wait -= dt
        d.vx *= 0.96
        d.vy *= 0.96
      } else {
        d.vx = (d.vx + (d.tx - d.x) * 0.035 * dt) * 0.8 ** dt
        d.vy = (d.vy + (d.ty - d.y) * 0.035 * dt) * 0.8 ** dt
      }
      if (mouse) {
        const dx = d.x - mouse.x
        const dy = d.y - mouse.y
        const r = Math.hypot(dx, dy) || 1
        if (r < 80) {
          d.vx += (dx / r) * (80 - r) * 0.06 * dt
          d.vy += (dy / r) * (80 - r) * 0.06 * dt
        }
      }
      d.x += d.vx * dt
      d.y += d.vy * dt
      if (d.wait > 0 || Math.abs(d.vx) + Math.abs(d.vy) > 0.02 || Math.abs(d.tx - d.x) + Math.abs(d.ty - d.y) > 0.3) busy = true
    }
    draw()
    frame = busy ? requestAnimationFrame(tick) : 0 // rest when tidy
  }

  function wake() {
    if (!frame) {
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }
  }

  function settle() {
    for (const d of dots) Object.assign(d, { x: d.tx, y: d.ty, vx: 0, vy: 0, wait: 0 })
    draw()
  }

  function resize() {
    const ratio = Math.min(2, window.devicePixelRatio || 1)
    w = canvas.clientWidth
    h = canvas.clientHeight
    canvas.width = w * ratio
    canvas.height = h * ratio
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    aim()
    if (still.matches) settle()
    else {
      draw()
      wake()
    }
  }

  function next() {
    if (still.matches || !onScreen || document.hidden) return
    shape = (shape + 1) % order.length
    aim()
    for (const d of dots) {
      const a = Math.random() * Math.PI * 2
      const p = 2 + Math.random() * 6
      d.vx = Math.cos(a) * p
      d.vy = Math.sin(a) * p
      d.wait = 12 + Math.random() * 40
    }
    wake()
  }

  const move = (e: PointerEvent) => {
    if (still.matches || e.pointerType === "touch") return
    const box = canvas.getBoundingClientRect()
    mouse = { x: e.clientX - box.left, y: e.clientY - box.top }
    wake()
  }
  const leave = () => {
    mouse = null
  }

  resize()
  if (!still.matches) {
    // start the mess around the picture, not on top of the words
    const box = canvas.getBoundingClientRect()
    const s = stage.getBoundingClientRect()
    const x0 = s.left - box.left
    const y0 = x0 > w / 3 ? 0 : s.top - box.top - 20
    for (const d of dots) {
      d.x = x0 + Math.random() * (w - x0)
      d.y = y0 + Math.random() * (h - y0)
      if (cloud) {
        // a loose round cloud instead of filling the whole space
        const a = Math.random() * Math.PI * 2
        const r = 0.6 * Math.random() ** 0.6
        d.x = x0 + s.width / 2 + Math.cos(a) * r * s.width
        d.y = s.top - box.top + s.height / 2 + Math.sin(a) * r * s.height
      }
      d.wait = 25 + Math.random() * 45
    }
    wake()
  }
  const watch = new ResizeObserver(resize)
  watch.observe(canvas)
  const seen = new IntersectionObserver(([e]) => {
    onScreen = e.isIntersecting
  })
  seen.observe(stage)
  const timer = setInterval(next, CHANGE_EVERY)
  host.addEventListener("pointermove", move)
  host.addEventListener("pointerleave", leave)

  return function stop() {
    clearInterval(timer)
    cancelAnimationFrame(frame)
    watch.disconnect()
    seen.disconnect()
    host.removeEventListener("pointermove", move)
    host.removeEventListener("pointerleave", leave)
  }
}
