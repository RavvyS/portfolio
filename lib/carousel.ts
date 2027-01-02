// Runs the card carousel: arrows, the little dots, and moving along by itself.
// It waits while it is off screen or under the mouse, and stops moving for good once someone uses it.
const EVERY = 3500 // milliseconds between moves

export function carousel(box: HTMLElement) {
  const row = box.querySelector("ul")!
  const cards = [...row.children] as HTMLElement[]
  const marks = [...box.querySelectorAll(".marks i")]
  const [back, on] = box.querySelectorAll("button")
  const still = window.matchMedia("(prefers-reduced-motion: reduce)")
  let onScreen = false
  let mouseOver = false

  function move(way: 1 | -1) {
    const room = row.scrollWidth - row.clientWidth
    const step = cards[1].offsetLeft - cards[0].offsetLeft
    let left = (Math.round(row.scrollLeft / step) + way) * step
    if (way > 0 && row.scrollLeft > room - 8) left = 0 // past the last card, go back to the start
    if (way < 0 && row.scrollLeft < 8) left = room
    row.scrollTo({ left, behavior: still.matches ? "auto" : "smooth" })
  }

  // A dot is red while its card is fully in view.
  const inView = new IntersectionObserver(
    (list) => list.forEach((e) => marks[cards.indexOf(e.target as HTMLElement)].classList.toggle("on", e.intersectionRatio > 0.9)),
    { root: row, threshold: [0, 0.9, 1] },
  )
  cards.forEach((c) => inView.observe(c))

  const seen = new IntersectionObserver(([e]) => (onScreen = e.isIntersecting), { threshold: 0.5 })
  seen.observe(row)
  const timer = setInterval(() => {
    if (onScreen && !mouseOver && !still.matches && !document.hidden) move(1)
  }, EVERY)

  const ends = new AbortController()
  const when = { signal: ends.signal, passive: true }
  const rest = () => clearInterval(timer)
  for (const name of ["pointerdown", "wheel", "focusin"]) box.addEventListener(name, rest, when)
  box.addEventListener("pointerenter", (e) => (mouseOver = e.pointerType === "mouse"), when)
  box.addEventListener("pointerleave", () => (mouseOver = false), when)
  back.addEventListener("click", () => move(-1), when)
  on.addEventListener("click", () => move(1), when)

  return function stop() {
    rest()
    ends.abort()
    seen.disconnect()
    inView.disconnect()
  }
}
