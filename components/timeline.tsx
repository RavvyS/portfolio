import { work } from "@/lib/content"

// Draws one bar for each place in the work list, using its "from" and "to" months.
const month = (ym: string) => {
  const [y, m] = ym.split("-").map(Number)
  return y * 12 + m - 1
}

export function Timeline() {
  const today = month(new Date().toISOString().slice(0, 7)) + 1
  const bars = [...work]
    .reverse()
    .map((w) => ({ place: w.place, now: !w.to, start: month(w.from), end: w.to ? month(w.to) + 1 : today }))
  const first = Math.min(...bars.map((b) => b.start))
  const last = Math.max(...bars.map((b) => b.end))
  const at = (m: number) => `${(((m - first) / (last - first)) * 100).toFixed(2)}%`
  const years = []
  for (let y = Math.floor(first / 12); y * 12 <= last - 6; y++) years.push({ y, x: at(Math.max(y * 12, first)) })

  // The same dates are written out in the list, so screen readers skip the drawing.
  return (
    <div className="line" aria-hidden="true">
      {years.map(({ y, x }) => (
        <span key={y} className="year" style={{ left: x }}>{y}</span>
      ))}
      {bars.map((b) => (
        <div key={b.place} className="row">
          <span className={b.now ? "bar now-bar" : "bar"} style={{ left: at(b.start), width: at(first + b.end - b.start) }} />
          <span className={b.start === first ? "tag inside" : "tag"} style={b.start === first ? undefined : { width: at(b.start) }}><b>{b.place}</b></span>
        </div>
      ))}
    </div>
  )
}
