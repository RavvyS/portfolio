"use client";

import { useRef, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const SKILLS = [
  { label: "Python",         emoji: "🐍", category: "Languages" },
  { label: "Java",           emoji: "☕", category: "Languages" },
  { label: "JavaScript",     emoji: "⚡", category: "Languages" },
  { label: "Kotlin",         emoji: "🟣", category: "Languages" },
  { label: "PHP",            emoji: "🐘", category: "Languages" },
  { label: "SQL",            emoji: "🗄️", category: "Languages" },
  { label: "Pandas",         emoji: "🐼", category: "Data & ML" },
  { label: "scikit-learn",   emoji: "🤖", category: "Data & ML" },
  { label: "Ridge Regression",emoji: "📈", category: "Data & ML" },
  { label: "Feature Eng.",   emoji: "🔬", category: "Data & ML" },
  { label: "Jupyter",        emoji: "📓", category: "Data & ML" },
  { label: "Apache Airflow", emoji: "🌊", category: "Data Eng." },
  { label: "PostgreSQL",     emoji: "🐘", category: "Data Eng." },
  { label: "ETL Pipelines",  emoji: "🔄", category: "Data Eng." },
  { label: "Docker",         emoji: "🐳", category: "DevOps" },
  { label: "Jenkins",        emoji: "🤵", category: "DevOps" },
  { label: "CI/CD",          emoji: "♾️",  category: "DevOps" },
  { label: "Git",            emoji: "🌿", category: "DevOps" },
  { label: "Blue Ocean",     emoji: "🌊", category: "DevOps" },
  { label: "React",          emoji: "⚛️",  category: "Web" },
  { label: "Next.js",        emoji: "▲",  category: "Web" },
  { label: "HTML/CSS",       emoji: "🎨", category: "Web" },
  { label: "REST APIs",      emoji: "🔗", category: "Web" },
  { label: "Kotlin Android", emoji: "📱", category: "Mobile" },
  { label: "Figma",          emoji: "🖌️", category: "Mobile" },
];

const CATEGORIES = ["All", "Languages", "Data & ML", "Data Eng.", "DevOps", "Web", "Mobile"];

export function SkillsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState("All");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const filtered = active === "All" ? SKILLS : SKILLS.filter((s) => s.category === active);

  return (
    <section id="skills" className="py-24" style={{ background: "#131313" }}>
      <div className="container mx-auto px-4">
        <div
          ref={sectionRef}
          className={cn(
            "transition-all duration-1000 ease-out",
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          {/* Heading */}
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-widest text-gray-400 font-semibold">
              What I work with
            </span>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold font-heading text-white">
              Tech Stack
            </h2>
            <div className="mt-3 mx-auto w-16 h-0.5 bg-gradient-to-r from-gray-500 to-gray-400 rounded-full" />
          </div>

          {/* Category filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={cn(
                  "px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200",
                  active === cat
                    ? "bg-gradient-to-r from-gray-600 to-gray-500 text-white shadow-lg shadow-gray-700/30"
                    : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/10"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Badges */}
          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {filtered.map((skill, i) => (
              <div
                key={skill.label}
                className="skill-badge flex items-center gap-2"
                style={{
                  opacity: visible ? 1 : 0,
                  transition: `opacity 0.5s ease ${i * 40}ms, transform 0.5s ease ${i * 40}ms`,
                  transform: visible ? "translateY(0)" : "translateY(12px)",
                }}
              >
                <span>{skill.emoji}</span>
                <span>{skill.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
