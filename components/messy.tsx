"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { dotsToWords } from "@/lib/dots-to-words"

export function Messy({ title, children }: { title: string; children: ReactNode }) {
  const host = useRef<HTMLElement>(null)
  const words = useRef<HTMLHeadingElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => dotsToWords(host.current!, words.current!, canvas.current!), [])
  return (
    <section id="hi" className="hi" ref={host}>
      <canvas ref={canvas} aria-hidden="true" />
      <div className="wrap">
        <h2 ref={words}>{title}</h2>
        {children}
      </div>
    </section>
  )
}
