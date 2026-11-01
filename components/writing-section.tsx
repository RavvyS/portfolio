"use client";

import { useRef, useEffect, useState } from "react";
import { ExternalLink } from "lucide-react";
import type { Article } from "@/lib/portfolio-schema";
import { cn } from "@/lib/utils";



// All tags use the same gray family — subtle variations per category
const TAG_COLORS: Record<string, string> = {
  Security:    "bg-gray-500/15 text-gray-300 border-gray-500/25",
  DevOps:      "bg-gray-600/15 text-gray-300 border-gray-600/25",
  Languages:   "bg-gray-400/15 text-gray-300 border-gray-400/25",
  ML:          "bg-gray-500/15 text-gray-300 border-gray-500/25",
  "Data Eng.": "bg-gray-600/15 text-gray-300 border-gray-600/25",
};

export function WritingSection({ articles, medium }: { articles: Article[]; medium: string }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="writing" className="py-24" style={{ background: "var(--bg-1)" }}>
      <div className="container mx-auto px-4">
        <div
          ref={sectionRef}
          className={cn(
            "transition-all duration-1000 ease-out",
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          {/* Heading */}
          <div className="text-center mb-14">
            <span className="text-xs uppercase tracking-widest text-gray-400 font-semibold">
              Words I've written
            </span>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold font-heading text-white">
              Writing
            </h2>
            <div className="mt-3 mx-auto w-16 h-0.5 bg-gradient-to-r from-gray-500 to-gray-400 rounded-full" />
            <p className="mt-4 text-gray-400 text-sm max-w-lg mx-auto">
              DevOps, security, ML, and hands-on troubleshooting — published on{" "}
              <a href={medium} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:underline">
                Medium
              </a>.
            </p>
          </div>

          {/* Article grid */}
          <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {articles.map((article, i) => (
              <a
                key={article.url}
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card flex flex-col group"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(20px)",
                  transition: `opacity 0.6s ease ${i * 80}ms, transform 0.6s ease ${i * 80}ms`,
                  textDecoration: "none",
                }}
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="text-2xl">{article.emoji}</span>
                  <span className={cn("text-xs px-2.5 py-0.5 rounded-full font-medium border", TAG_COLORS[article.tag])}>
                    {article.tag}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-white font-heading leading-snug mb-2 group-hover:text-gray-300 transition-colors flex-1">
                  {article.title}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed mb-4">
                  {article.description}
                </p>
                <div className="flex items-center gap-1.5 text-xs text-gray-500 group-hover:text-gray-300 transition-colors mt-auto pt-2 border-t border-white/5">
                  <ExternalLink className="h-3 w-3" />
                  Read on Medium
                </div>
              </a>
            ))}
          </div>

          {/* View all */}
          <div className="text-center mt-10">
            <a
              href={medium}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border border-gray-600/40 text-gray-300 hover:bg-gray-500/10 hover:border-gray-500/50 transition-all text-sm font-medium"
            >
              View all articles on Medium
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
