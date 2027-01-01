"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { startDotField } from "@/lib/dot-field"
import type { GlyphName } from "@/lib/glyphs"

// One picture for each place: Team Collaboro, OneData, Insighture, SLIIT
const pictures: GlyphName[] = ["code", "bug", "bars", "cap"]

export function Now({ children }: { children: ReactNode }) {
  const host = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const stage = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // wait until someone scrolls here, so they see the dots tidy themselves
    let stop: (() => void) | undefined
    const seen = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        seen.disconnect()
        stop = startDotField(canvas.current!, stage.current!, host.current!, pictures, true)
      },
      { threshold: 0.4 },
    )
    seen.observe(stage.current!)
    return () => {
      seen.disconnect()
      stop?.()
    }
  }, [])

  return (
    <div className="now" ref={host}>
      <canvas ref={canvas} aria-hidden="true" />
      <div className="now-words">{children}</div>
      <div className="now-stage" ref={stage} />
    </div>
  )
}
