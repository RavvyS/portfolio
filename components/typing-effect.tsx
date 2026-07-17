"use client";

import { useState, useEffect } from "react";

const PHRASES = [
  "Software Engineer",
  "Full Stack Developer",
  "Data Engineer",
  "DevOps Enthusiast",
  "Mobile Developer",
  "Technical Writer",
];

export function TypingEffect() {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [charIdx, setCharIdx] = useState(0);

  useEffect(() => {
    const current = PHRASES[phraseIdx];

    if (!deleting && charIdx < current.length) {
      const t = setTimeout(() => {
        setDisplayed(current.slice(0, charIdx + 1));
        setCharIdx((c) => c + 1);
      }, 60);
      return () => clearTimeout(t);
    } else if (!deleting && charIdx === current.length) {
      const t = setTimeout(() => setDeleting(true), 1800);
      return () => clearTimeout(t);
    } else if (deleting && charIdx > 0) {
      const t = setTimeout(() => {
        setDisplayed(current.slice(0, charIdx - 1));
        setCharIdx((c) => c - 1);
      }, 35);
      return () => clearTimeout(t);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setPhraseIdx((i) => (i + 1) % PHRASES.length);
    }
  }, [charIdx, deleting, phraseIdx]);

  return (
    <span className="inline-block text-gray-300">
      {displayed}
      <span className="cursor-blink ml-0.5 text-gray-400">|</span>
    </span>
  );
}
