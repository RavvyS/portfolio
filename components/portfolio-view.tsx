"use client";


import type { Portfolio } from "@/lib/portfolio-schema";
import Image from "next/image";
import { Github, MapPin, GraduationCap, ArrowUpRight, ArrowDown, Linkedin } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { Navbar } from "@/components/navbar";
import { ProjectsSection } from "@/components/projects-section";
import { SkillsSection } from "@/components/skills-section";
import { TimelineSection } from "@/components/timeline-section";
import { WritingSection } from "@/components/writing-section";
import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export function PortfolioView({ content }: { content: Portfolio }) {
  const { profile, projects, timeline, skills, articles } = content;
  const [contactVisible, setContactVisible] = useState(false);

  const contactContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const makeObserver = (
      ref: React.RefObject<HTMLDivElement | null>,
      setter: (v: boolean) => void
    ) => {
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) { setter(true); obs.disconnect(); }
        },
        { threshold: 0.1 }
      );
      if (ref.current) obs.observe(ref.current);
      return obs;
    };

    const o3 = makeObserver(contactContentRef, setContactVisible);
    return () => { o3.disconnect(); };
  }, []);


  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-0)" }}>

      {/* ── Navbar ─────────────────────────────────────── */}
      <Navbar profile={profile} />

      <section id="home" className="hero-section relative overflow-hidden" aria-labelledby="intro-title">
        <div className="hero-grid" aria-hidden="true" />
        <div id="about" className="intro-layout container mx-auto px-5 relative max-w-6xl">
          <div className="intro-copy">
            <p className="eyebrow mb-6 flex items-center gap-3"><span className="intro-dot" /> A little about me</p>
            <p className="text-lg text-gray-300 mb-3">{profile.greeting}</p>
            <h1 id="intro-title" className="intro-title">{profile.headline}<br /> <span className="gradient-text">{profile.headlineAccent}</span></h1>
            <p className="intro-role">{profile.role} <span>at {profile.company}</span></p>
            <p className="intro-description">{profile.bio}</p>
            <p className="intro-description mt-4">{profile.bioMore}</p>
            <div className="flex flex-wrap gap-3 mt-8">
              <button onClick={() => scrollTo("projects")} className="btn-gradient inline-flex items-center gap-3 px-6 py-3.5 rounded-xl font-semibold">Explore my work <ArrowUpRight className="h-4 w-4" /></button>
              <a href={profile.cv} download className="intro-cv inline-flex items-center gap-3 px-6 py-3.5 rounded-xl">Download CV <ArrowDown className="h-4 w-4" /></a>
            </div>
            <div className="intro-socials">
              <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" /> {profile.location}</span>
              <div className="flex gap-4">
                <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github className="h-4 w-4" /></a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin className="h-4 w-4" /></a>
              </div>
            </div>
          </div>
          <figure className="intro-portrait">
            <div className="portrait-frame">
              <Image src={profile.portrait} alt={profile.name} fill sizes="(max-width: 767px) 90vw, 440px" preload className="portrait-image" />
              <div className="portrait-shade" />
              <figcaption className="portrait-caption"><span>THE PERSON BEHIND THE CODE</span><p>{profile.name}</p></figcaption>
            </div>
            <span className="portrait-index" aria-hidden="true">01 / INTRODUCTION</span>
          </figure>
          <div className="intro-footnote">
            <span className="inline-flex items-center gap-2"><GraduationCap className="h-4 w-4" /> {profile.education}</span>
            <a href={profile.medium} target="_blank" rel="noopener noreferrer">Sharing what I learn on Medium <ArrowUpRight className="h-3.5 w-3.5" /></a>
            <button onClick={() => scrollTo("projects")}>Scroll to explore <ArrowDown className="h-3.5 w-3.5" /></button>
          </div>
        </div>
      </section>

      <ProjectsSection projects={projects} github={profile.github} />
      <TimelineSection timeline={timeline} email={profile.email} />

      <div className="section-divider mx-auto max-w-4xl" />

      {/* ── SKILLS ────────────────────────────────────── */}
      <SkillsSection skills={skills} />

      <div className="section-divider mx-auto max-w-4xl" />

      {/* ── PROJECTS ──────────────────────────────────── */}
      <div className="section-divider mx-auto max-w-4xl" />

      {/* ── WRITING ───────────────────────────────────── */}
      <WritingSection articles={articles} medium={profile.medium} />

      <div className="section-divider mx-auto max-w-4xl" />

      {/* ── TIMELINE ──────────────────────────────────── */}


      <div className="section-divider mx-auto max-w-4xl" />

      {/* ── CONTACT ───────────────────────────────────── */}
      <section id="contact" className="py-24" style={{ background: "var(--bg-1)" }}>
        <div className="container mx-auto px-4">
          <div
            ref={contactContentRef}
            className={cn(
              "transition-all duration-1000 ease-out",
              contactVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            )}
          >
            <div className="text-center mb-12">
              <span className="text-xs uppercase tracking-widest text-gray-400 font-semibold">Let's talk</span>
              <h2 className="mt-2 text-3xl md:text-4xl font-bold font-heading text-white">Get in Touch</h2>
              <div className="mt-3 mx-auto w-16 h-0.5 bg-gradient-to-r from-gray-500 to-gray-400 rounded-full" />
              <p className="mt-4 text-gray-400 text-sm max-w-md mx-auto">
                {profile.contactIntro}
              </p>
            </div>

            {/* Quick links */}
            <div className="flex flex-wrap justify-center gap-3 mb-10">
              {[
                { label: profile.email, href: `mailto:${profile.email}`, icon: "📧" },
                { label: profile.website, href: profile.website, icon: "🌐" },
                { label: "GitHub", href: profile.github, icon: "🐙" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-500/10 border border-gray-600/25 text-gray-300 hover:bg-gray-500/15 transition-all text-sm font-medium"
                >
                  <span>{link.icon}</span> {link.label}
                </a>
              ))}
            </div>

            <ContactForm recipientEmail={profile.email} />
          </div>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────── */}
      <footer className="py-10 border-t" style={{ background: "var(--bg-0)", borderColor: "rgba(99,102,241,0.15)" }}>
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()}{" "}
              <span className="gradient-text font-semibold">{profile.name}</span>
              {" "}· Built with Next.js &amp; ☕
            </p>
            <div className="flex items-center gap-5">
              {[
                { label: "GitHub", href: profile.github, icon: <Github className="h-4 w-4" /> },
                {
                  label: "LinkedIn",
                  href: profile.linkedin,
                  icon: (
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                      <path d="M19 0H5a5 5 0 00-5 5v14a5 5 0 005 5h14a5 5 0 005-5V5a5 5 0 00-5-5zM8 19H5V8h3v11zM6.5 6.73a1.77 1.77 0 110-3.54 1.77 1.77 0 010 3.54zM20 19h-3v-5.6c0-3.37-4-3.12-4 0V19h-3V8h3v1.77C14.39 7.33 20 7.17 20 12.7V19z" />
                    </svg>
                  ),
                },
                {
                  label: "Medium",
                  href: profile.medium,
                  icon: (
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                      <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
                    </svg>
                  ),
                },
              ].map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label} className="footer-link hover:scale-110 transition-transform">
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
