"use client"

import { useRef, type ReactNode } from "react"

// A row that scrolls sideways, with buttons for people who don't swipe.
export function Gallery({ label, children }: { label: string; children: ReactNode }) {
  const row = useRef<HTMLUListElement>(null)

  function go(way: 1 | -1) {
    const card = row.current?.firstElementChild
    if (card) row.current?.scrollBy({ left: way * (card.clientWidth + 16), behavior: "smooth" })
  }

  return (
    <div className="gallery">
      <ul ref={row} tabIndex={0} aria-label={label}>
        {children}
      </ul>
      <div className="arrows wrap">
        <button type="button" aria-label="Previous project" onClick={() => go(-1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <button type="button" aria-label="Next project" onClick={() => go(1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
    </div>
  )
}
