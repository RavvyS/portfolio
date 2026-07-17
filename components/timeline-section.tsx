"use client";

import { useRef, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const TIMELINE = [
  {
    period: "2022 — Present",
    title: "BSc (Hons) in Information Technology",
    org: "Sri Lanka Institute of Information Technology (SLIIT)",
    location: "Malabe, Sri Lanka",
    description:
      "Studying software engineering, databases, networking, data structures, and computer science fundamentals. Active contributor to the MS Club of SLIIT — published a technical article through the club's Medium publication.",
    type: "education",
  },
];

const TYPE_META: Record<string, { gradient: string; dot: string; label: string }> = {
  education: {
    gradient: "from-gray-600 to-gray-500",
    dot: "bg-gradient-to-br from-gray-500 to-gray-600",
    label: "🎓 Education",
  },
  job: {
    gradient: "from-gray-500 to-gray-400",
    dot: "bg-gradient-to-br from-gray-400 to-gray-500",
    label: "💼 Work",
  },
};

export function TimelineSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="timeline" className="py-24" style={{ background: "#0c0c0c" }}>
      <div className="container mx-auto px-4">
        <div
          ref={sectionRef}
          className={cn(
            "transition-all duration-1000 ease-out",
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          {/* Heading */}
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-widest text-gray-400 font-semibold">
              Background
            </span>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold font-heading text-white">
              Education &amp; Experience
            </h2>
            <div className="mt-3 mx-auto w-16 h-0.5 bg-gradient-to-r from-gray-500 to-gray-400 rounded-full" />
          </div>

          <div className="max-w-2xl mx-auto relative">
            {/* Vertical line */}
            <div
              className="absolute left-[6px] top-4 bottom-0 w-px"
              style={{ background: "linear-gradient(to bottom, #64748b, rgba(163,163,163,0.08))" }}
            />

            <div className="space-y-8">
              {TIMELINE.map((item, i) => {
                const meta = TYPE_META[item.type];
                return (
                  <div
                    key={i}
                    className="flex gap-6"
                    style={{
                      opacity: visible ? 1 : 0,
                      transform: visible ? "translateX(0)" : "translateX(-20px)",
                      transition: `opacity 0.6s ease ${i * 120}ms, transform 0.6s ease ${i * 120}ms`,
                    }}
                  >
                    <div className="flex flex-col items-center pt-1.5">
                      <div className={cn("timeline-dot flex-shrink-0", meta.dot)} />
                    </div>

                    <div className="project-card flex-1 ml-2">
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className={cn("text-xs font-semibold px-2.5 py-0.5 rounded-full bg-gradient-to-r text-white", meta.gradient)}>
                          {meta.label}
                        </span>
                        <span className="text-xs text-gray-400 font-mono">{item.period}</span>
                      </div>
                      <h3 className="text-base font-semibold text-white font-heading mb-0.5">{item.title}</h3>
                      <p className="text-sm text-gray-400 mb-1">{item.org}</p>
                      <p className="text-xs text-gray-500 flex items-center gap-1 mb-3">📍 {item.location}</p>
                      <p className="text-sm text-gray-400 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                );
              })}

              {/* Open-to-work end node */}
              <div
                className="flex gap-6"
                style={{
                  opacity: visible ? 1 : 0,
                  transition: `opacity 0.6s ease ${TIMELINE.length * 120}ms`,
                }}
              >
                <div className="flex flex-col items-center pt-1.5">
                  <div className="w-3.5 h-3.5 rounded-full flex-shrink-0 border-2 border-dashed border-gray-600/60" style={{ background: "transparent" }} />
                </div>
                <div className="ml-2 project-card flex-1 flex items-center gap-3" style={{ borderStyle: "dashed", borderColor: "rgba(100,116,139,0.2)" }}>
                  <span className="text-lg">🚀</span>
                  <p className="text-sm text-gray-400 italic">
                    Next chapter — actively seeking internship &amp; full-time opportunities.{" "}
                    <a href="mailto:ravindusdc@gmail.com" className="text-gray-300 hover:underline not-italic">
                      Let's connect →
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
