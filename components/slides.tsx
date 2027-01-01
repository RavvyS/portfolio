"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { autoSlide } from "@/lib/auto-slide"

export function Slides({ label, children }: { label: string; children: ReactNode }) {
  const row = useRef<HTMLUListElement>(null)
  useEffect(() => autoSlide(row.current!), [])
  return (
    <ul className="projects" ref={row} tabIndex={0} aria-label={label}>
      {children}
    </ul>
  )
}
