"use client"

import { useState } from "react"

export function CopyEmail({ email }: { email: string }) {
  const [label, setLabel] = useState("Copy my email")

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setLabel("Copied")
    } catch {
      setLabel("Select the address above to copy it")
    }
    setTimeout(() => setLabel("Copy my email"), 2500)
  }

  return (
    <button type="button" className="button" onClick={copy} aria-live="polite">
      {label}
    </button>
  )
}
