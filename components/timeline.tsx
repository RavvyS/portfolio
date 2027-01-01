import { work } from "@/lib/content"

// One column of dots for every month, using the "from" and "to" months in the work list.
const month = (ym: string) => {
  const [y, m] = ym.split("-").map(Number)
  return y * 12 + m - 1
}
const TALL = 3

export function Timeline() {
  const today = month(new Date().toISOString().slice(0, 7))
  const rows = [...work]
    .reverse()
    .map((w) => ({ place: w.place, now: !w.to, start: month(w.from), end: w.to ? month(w.to) : today }))
  const first = Math.min(...rows.map((r) => r.start))
  const last = Math.max(...rows.map((r) => r.end))
  const months = Array.from({ length: last - first + 1 }, (_, i) => first + i)
  const years = months.filter((m, i) => (i === 0 || m % 12 === 0) && last - m > 5)

  // The same dates are written out in the list, so screen readers skip the drawing.
  return (
    <div className="line" aria-hidden="true">
      <div className="years">
        {years.map((m) => (
          <span key={m} style={{ left: `${((m - first) / months.length) * 100}%` }}>{Math.floor(m / 12)}</span>
        ))}
      </div>
      {rows.map((r) => (
        <div key={r.place} className={r.now ? "row today" : "row"}>
          <p>{r.place}</p>
          <svg viewBox={`0 0 ${months.length} ${TALL}`}>
            {months.flatMap((m, x) =>
              Array.from({ length: TALL }, (_, y) => (
                <circle key={`${m}-${y}`} cx={x + 0.5} cy={y + 0.5} r={m >= r.start && m <= r.end ? 0.4 : 0.14} className={m >= r.start && m <= r.end ? "on" : undefined} />
              )),
            )}
          </svg>
        </div>
      ))}
    </div>
  )
}
