"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { startDotField } from "@/lib/dot-field"

export function Hero({ children }: { children: ReactNode }) {
  const host = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const field = useRef<ReturnType<typeof startDotField> | null>(null)

  useEffect(() => {
    field.current = startDotField(canvas.current!, stage.current!, host.current!)
    return () => field.current?.stop()
  }, [])

  return (
    <section className="hero" ref={host}>
      <canvas ref={canvas} aria-hidden="true" />
      <div className="wrap hero-grid">
        <div className="hero-words">{children}</div>
        <div className="hero-play">
          <div className="stage" ref={stage} />
          <button type="button" className="mess" onClick={() => field.current?.mess()}>
            Mess it up
          </button>
        </div>
      </div>
    </section>
  )
}
