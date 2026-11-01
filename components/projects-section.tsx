"use client";

import { useState } from "react";
import { Github, ExternalLink, ArrowUpRight, Layers, Smartphone, Database } from "lucide-react";
import { cn } from "@/lib/utils";

import type { Project } from "@/lib/portfolio-schema";
const FILTERS = ["All", "Web", "Mobile", "Data"] as const;
type Filter = typeof FILTERS[number];
function category(project: Project): Exclude<Filter, "All"> {
  if (project.tech.includes("React Native") || project.tech.includes("Kotlin")) return "Mobile";
  if (project.tech.includes("Python")) return "Data";
  return "Web";
}

export function ProjectsSection({ projects, github }: { projects: Project[]; github: string }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [showAll, setShowAll] = useState(false);
  const ordered = [...projects].sort((a, b) => Number(b.featured) - Number(a.featured));
  const filtered = ordered.filter(p => filter === "All" || category(p) === filter);
  const visible = showAll || filter !== "All" ? filtered : filtered.slice(0, 3);
  return (
    <section id="projects" className="py-20 sm:py-24 px-5">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-9">
          <div><p className="eyebrow">Selected work</p><h2 className="text-3xl sm:text-4xl font-bold mt-3">Ideas turned into applications<span className="text-teal-300">.</span></h2><p className="text-gray-400 mt-4">Web platforms, mobile experiences, and the data behind them.</p></div>
          <a href={github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-teal-300 whitespace-nowrap py-3">Explore GitHub <ArrowUpRight className="w-4 h-4" /></a>
        </div>
        <div className="flex flex-wrap items-center gap-2 mb-8" aria-label="Filter projects">
          {FILTERS.map(f => <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)} className={cn("project-filter px-5 py-3 rounded-full text-sm font-medium", filter === f && "selected")}>{f}</button>)}
          <span className="text-sm text-gray-400 sm:ml-auto" aria-live="polite">{visible.length} of {filtered.length} projects</span>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map(project => {
            const kind = category(project);
            const Icon = kind === "Data" ? Database : kind === "Mobile" ? Smartphone : Layers;
            return <article key={project.title + project.github} className="work-card flex flex-col overflow-hidden">
              <div className={cn("project-cover", kind.toLowerCase())} aria-hidden="true"><div className="cover-orbit" /><Icon className="w-16 h-16 relative" strokeWidth={1} /><span className="cover-label">{kind} / {project.tech[0]}</span></div>
              <div className="p-6 flex flex-col flex-1">
                <p className="eyebrow text-[10px] mb-3">{kind} development · {project.status.replaceAll("-", " ")}</p>
                <h3 className="text-lg font-semibold leading-snug">{project.title}</h3>
                <p className="text-sm text-gray-300 leading-relaxed mt-3 line-clamp-3">{project.description}</p>
                <div className="flex flex-wrap gap-2 mt-5 mb-5">{project.tech.slice(0, 4).map(t => <span key={t} className="text-xs rounded-md px-2 py-1 bg-white/5 text-gray-300">{t}</span>)}{project.tech.length > 4 && <span className="text-xs text-gray-400 py-1">+{project.tech.length - 4}</span>}</div>
                <details className="project-details text-sm mb-5"><summary className="cursor-pointer text-teal-300 py-2">View details</summary><p className="text-gray-300 leading-relaxed mt-3">{project.description}</p><p className="text-xs text-gray-400 leading-relaxed mt-3"><strong className="text-gray-200">Full stack:</strong> {project.tech.join(" · ")}</p></details>
                <div className="flex gap-5 border-t border-white/10 pt-4 mt-auto"><a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`GitHub repository for ${project.title}`} className="inline-flex items-center gap-2 text-sm text-gray-200 hover:text-teal-300 py-2"><Github className="w-4 h-4" /> Source code</a>{project.medium && <a href={project.medium} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-gray-200 hover:text-teal-300 py-2"><ExternalLink className="w-4 h-4" /> Write-up</a>}</div>
              </div>
            </article>;
          })}
        </div>
        {filter === "All" && <div className="text-center mt-10"><button onClick={() => setShowAll(v => !v)} aria-expanded={showAll} className="px-6 py-3.5 border border-white/20 rounded-xl text-sm text-gray-200 hover:border-teal-300/50">{showAll ? "Show selected projects ↑" : `View all ${projects.length} projects ↓`}</button></div>}
      </div>
    </section>
  );
}
