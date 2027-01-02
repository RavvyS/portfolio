"use client"

import { Children, useEffect, useRef, type ReactNode } from "react"
import { carousel } from "@/lib/carousel"

// Each child is one <li> card.
export function Carousel({ label, children }: { label: string; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => carousel(box.current!), [])
  return (
    <div className="carousel" ref={box} role="group" aria-label={label}>
      <ul className="cards" tabIndex={0} aria-label={label}>{children}</ul>
      <div className="steer">
        <div className="marks" aria-hidden="true">
          {Children.map(children, () => <i />)}
        </div>
        <button type="button" aria-label="Previous project">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5" /></svg>
        </button>
        <button type="button" aria-label="Next project">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5.5 16 12l-6.5 6.5" /></svg>
        </button>
      </div>
    </div>
  )
}
