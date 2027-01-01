import { work } from "@/lib/content"

// One dot for every month. Opening a place turns its months red.
const month = (ym: string) => {
  const [y, m] = ym.split("-").map(Number)
  return y * 12 + m - 1
}

export function Calendar() {
  const today = month(new Date().toISOString().slice(0, 7))
  const places = work.map((w) => ({ ...w, start: month(w.from), end: w.to ? month(w.to) : today }))
  const firstYear = Math.floor(Math.min(...places.map((p) => p.start)) / 12)
  const lastYear = Math.floor(Math.max(...places.map((p) => p.end)) / 12)
  const years = Array.from({ length: lastYear - firstYear + 1 }, (_, i) => firstYear + i)

  return (
    <div className="calendar">
      <style>{places.map((_, i) => `.calendar:has(.place-${i}[open]) .at-${i}{background:var(--red)}`).join("")}</style>
      {/* The dates are written out in the list, so screen readers skip the dots. */}
      <div className="months" aria-hidden="true">
        <span />
        {[..."JFMAMJJASOND"].map((m, i) => <span key={i}>{m}</span>)}
        {years.map((y) => [
          <span key={y} className="year">{y}</span>,
          ...Array.from({ length: 12 }, (_, i) => {
            const here = places.flatMap((p, n) => (y * 12 + i >= p.start && y * 12 + i <= p.end ? [`at-${n}`] : []))
            return <i key={`${y}-${i}`} className={here.length ? here.join(" ") : "empty"} />
          }),
        ])}
      </div>
      <div className="places">
        {places.map((p, i) => (
          <details key={p.place} name="places" className={`place-${i}`} open={i === 0}>
            <summary>
              <h3>{p.place}</h3>
              <p className="role">{p.title}</p>
              <p>{p.when}</p>
            </summary>
            <p className="did">{p.text}</p>
            {p.tools && <p className="tools">{p.tools}</p>}
          </details>
        ))}
      </div>
    </div>
  )
}
