"use client"

import { useEffect, useRef, useState } from "react"
import { work } from "@/lib/content"

// A red dot visits each place in turn, oldest first, and stops at the job you have now.
export function Trip() {
  const list = useRef<HTMLOListElement>(null)
  const [step, setStep] = useState("")

  useEffect(() => {
    setStep("wait")
    const seen = new IntersectionObserver(([e]) => e.isIntersecting && (setStep("go"), seen.disconnect()), { threshold: 0.6 })
    seen.observe(list.current!)
    return () => seen.disconnect()
  }, [])

  return (
    <ol className={`trip ${step}`} ref={list}>
      {[...work].reverse().map((w) => (
        <li key={w.place}>
          <h3>{w.place}</h3>
          <p>{w.title}</p>
          <p>{w.when}</p>
        </li>
      ))}
    </ol>
  )
}
