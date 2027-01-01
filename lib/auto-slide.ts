// On small screens, moves a sideways row along by itself, one card at a time, then goes back to the start.
// It waits while the row is off screen, and stops for good once someone swipes it themselves.
const EVERY = 3500 // milliseconds on each card

export function autoSlide(row: HTMLElement) {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)")
  let onScreen = false
  const seen = new IntersectionObserver(([e]) => (onScreen = e.isIntersecting), { threshold: 0.5 })
  seen.observe(row)

  const timer = setInterval(() => {
    const room = row.scrollWidth - row.clientWidth
    if (!onScreen || still.matches || document.hidden || room < 4) return
    const [a, b] = row.children as unknown as HTMLElement[]
    const atEnd = row.scrollLeft > room - 8
    row.scrollTo({ left: atEnd ? 0 : row.scrollLeft + b.offsetLeft - a.offsetLeft, behavior: "smooth" })
  }, EVERY)

  const stop = () => {
    clearInterval(timer)
    seen.disconnect()
    for (const name of ["pointerdown", "wheel", "focusin"]) row.removeEventListener(name, stop)
  }
  for (const name of ["pointerdown", "wheel", "focusin"]) row.addEventListener(name, stop, { passive: true })
  return stop
}
