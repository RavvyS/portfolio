// Plays once: messy dots fly in from all over the section and tidy themselves into the heading.
const FLY = 1400 // milliseconds for the dots to arrive
const SWAP = 300 // milliseconds to swap the dots for the real words

export function dotsToWords(host: HTMLElement, words: HTMLElement, canvas: HTMLCanvasElement) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {}
  let frame = 0
  let over = false
  words.style.opacity = "0"

  // Draw each word where the page puts it, then keep a dot wherever there is ink.
  function places(w: number, h: number) {
    const box = host.getBoundingClientRect()
    const css = getComputedStyle(words)
    const size = parseFloat(css.fontSize)
    const paper = document.createElement("canvas")
    paper.width = w
    paper.height = h
    const pen = paper.getContext("2d", { willReadFrequently: true })!
    pen.font = `${css.fontWeight} ${size}px ${css.fontFamily}`
    if ("letterSpacing" in pen) pen.letterSpacing = css.letterSpacing
    pen.textBaseline = "alphabetic"
    const m = pen.measureText("x")
    const node = words.firstChild as Text
    for (const match of node.data.matchAll(/\S+/g)) {
      const range = document.createRange()
      range.setStart(node, match.index)
      range.setEnd(node, match.index + match[0].length)
      const r = range.getBoundingClientRect()
      const base = r.top + (r.height - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent
      pen.fillText(match[0], r.left - box.left, base - box.top)
    }
    const gap = Math.max(2.5, size / 20)
    const ink = pen.getImageData(0, 0, w, h).data
    const found: { x: number; y: number }[] = []
    for (let y = gap / 2; y < h; y += gap)
      for (let x = gap / 2; x < w; x += gap) if (ink[(Math.floor(y) * w + Math.floor(x)) * 4 + 3] > 120) found.push({ x, y })
    return { found, size: gap * 0.42 }
  }

  function play() {
    const w = Math.round(host.clientWidth)
    const h = Math.round(host.clientHeight)
    const ratio = Math.min(2, window.devicePixelRatio || 1)
    canvas.width = w * ratio
    canvas.height = h * ratio
    const ctx = canvas.getContext("2d")!
    ctx.scale(ratio, ratio)
    const { found, size } = places(w, h)
    const dots = found.map((t) => ({ ...t, sx: Math.random() * w, sy: Math.random() * h, late: Math.random() * 0.35, white: Math.random() < 0.15 }))
    const ink = getComputedStyle(host).color
    const start = performance.now()

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / FLY)
      const swap = Math.min(1, Math.max(0, (now - start - FLY) / SWAP))
      ctx.clearRect(0, 0, w, h)
      ctx.globalAlpha = Math.min(1, t * 8) * (1 - swap)
      for (const white of [false, true]) {
        ctx.fillStyle = white ? "#fff" : ink
        ctx.beginPath()
        for (const d of dots) {
          if (d.white !== white) continue
          const p = Math.min(1, Math.max(0, (t - d.late) / (1 - d.late)))
          const e = p < 0.5 ? 4 * p ** 3 : 1 - (2 - 2 * p) ** 3 / 2
          const x = d.sx + (d.x - d.sx) * e
          const y = d.sy + (d.y - d.sy) * e
          ctx.moveTo(x + size, y)
          ctx.arc(x, y, size, 0, 7)
        }
        ctx.fill()
      }
      words.style.opacity = String(swap)
      if (swap < 1) frame = requestAnimationFrame(tick)
      else words.style.opacity = ""
    }
    frame = requestAnimationFrame(tick)
  }

  const seen = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return
      seen.disconnect()
      document.fonts.ready.then(() => !over && play())
    },
    { threshold: 0.9 },
  )
  seen.observe(words)

  return function stop() {
    over = true
    seen.disconnect()
    cancelAnimationFrame(frame)
    words.style.opacity = ""
  }
}
