"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { startDotField } from "@/lib/dot-field"
import type { GlyphName } from "@/lib/glyphs"

const pictures: GlyphName[] = ["hi", "mac", "lungs", "paw", "room", "bowl", "pin", "heart", "panel", "bin", "book", "boat"]

export function Hero({ children }: { children: ReactNode }) {
  const host = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const stage = useRef<HTMLDivElement>(null)

  useEffect(() => {
    return startDotField(canvas.current!, stage.current!, host.current!, pictures)
  }, [])

  return (
    <section className="hero" ref={host}>
      <canvas ref={canvas} aria-hidden="true" />
      <div className="wrap hero-grid">
        <div className="hero-words">{children}</div>
        <div className="stage" ref={stage} />
      </div>
    </section>
  )
}
