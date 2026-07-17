"use client";


import { ChevronDown, Github, ExternalLink, MapPin, GraduationCap, BookOpen } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { Navbar } from "@/components/navbar";
import { TypingEffect } from "@/components/typing-effect";
import { SkillsSection } from "@/components/skills-section";
import { TimelineSection } from "@/components/timeline-section";
import { WritingSection } from "@/components/writing-section";
import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/* ─────────────────────────────────────────────────────────────
   Real projects data
───────────────────────────────────────────────────────────── */
const PROJECTS = [
  {
    title: "Weather Prediction Using Ridge Regression",
    description:
      "An end-to-end ML project that predicts next-day weather using historical data. Includes data cleaning, feature engineering, Ridge Regression training, and backtesting to evaluate accuracy.",
    tech: ["Python", "Jupyter Notebook", "scikit-learn", "Pandas", "Matplotlib"],
    status: "completed",
    github: "https://github.com/RavvyS/WeatherPredictLive-ML",
    medium: "https://medium.com/@ravindusdc/weather-prediction-using-ridge-regression-ml-4f8d9f43343b",
    emoji: "🌦️",
  },
  {
    title: "ETL Pipeline",
    description:
      "A data pipeline that extracts weather data from a public API, transforms it (cleaning + aggregations), and loads it into a PostgreSQL database — orchestrated with Apache Airflow.",
    tech: ["Python", "Apache Airflow", "PostgreSQL", "Pandas"],
    status: "completed",
    github: "https://github.com/RavvyS/ETL-Pipeline",
    medium: "https://medium.com/@ravindusdc/etl-pipeline-c5567e7c77b3",
    emoji: "🔄",
  },
  {
    title: "PetHomez",
    description:
      "A mobile app designed to make pet adoption simple and accessible. Designed the full UI in Figma, then built it into a complete functional Android app using Kotlin.",
    tech: ["Kotlin", "Android", "Figma"],
    status: "completed",
    github: "https://github.com/RavvyS/PetHomez",
    medium: null,
    emoji: "🐾",
  },
  {
    title: "Boat Safari Trip Management System",
    description:
      "A reservation and booking management system to streamline trip scheduling and day-to-day operations for a boat safari business.",
    tech: ["JavaScript", "PHP", "SQL", "HTML", "CSS"],
    status: "completed",
    github: "https://github.com/RavvyS/BoatSafariTripManagementSYSTEM",
    medium: null,
    emoji: "⛵",
  },
  {
    title: "MovieAPI",
    description:
      "A movie search and favorites app — fetch the newest releases, view movie details, and manage a personal favorites list using a public movie API.",
    tech: ["JavaScript", "HTML", "CSS"],
    status: "completed",
    github: "https://github.com/RavvyS/MovieAPI",
    medium: null,
    emoji: "🎬",
  },
  {
    title: "Online Vehicle Service & Fuel Station System",
    description:
      "A management system built to optimize fuel distribution and streamline vehicle service operations — featuring scheduling, billing, and station monitoring.",
    tech: ["Java", "JavaScript", "MySQL", "HTML", "CSS"],
    status: "completed",
    github: "https://github.com/RavvyS/Online-Vehicle-Service-and-Fuel-Station-Management-System",
    medium: null,
    emoji: "⛽",
  },
];

/* ─────────────────────────────────────────────────────────────
   Main page
───────────────────────────────────────────────────────────── */
export default function Home() {
  const [aboutVisible, setAboutVisible] = useState(false);
  const [projectsVisible, setProjectsVisible] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);

  const aboutContentRef = useRef<HTMLDivElement>(null);
  const projectsContentRef = useRef<HTMLDivElement>(null);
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

    const o1 = makeObserver(aboutContentRef, setAboutVisible);
    const o2 = makeObserver(projectsContentRef, setProjectsVisible);
    const o3 = makeObserver(contactContentRef, setContactVisible);
    return () => { o1.disconnect(); o2.disconnect(); o3.disconnect(); };
  }, []);

  const heroStyle = { height: "100vh" };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen" style={{ background: "#0c0c0c" }}>

      {/* ── Navbar ─────────────────────────────────────── */}
      <Navbar />

      {/* ── HERO ──────────────────────────────────────── */}
      <section id="home" className="relative w-full overflow-hidden" style={{ ...heroStyle, background: "#0c0c0c" }}>
        {/* Aurora glows */}
        <div className="aurora-glow" style={{ width: 600, height: 600, background: "rgba(163,163,163,0.08)", top: "15%", left: "50%", transform: "translateX(-50%)" }} />
        <div className="aurora-glow" style={{ width: 320, height: 320, background: "rgba(115,115,115,0.06)", bottom: "20%", right: "15%" }} />
        <div className="aurora-glow" style={{ width: 250, height: 250, background: "rgba(163,163,163,0.05)", bottom: "25%", left: "10%" }} />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
          <div className="text-center max-w-3xl mx-auto">

            {/* Status badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gray-500/10 border border-gray-600/20 text-gray-300 text-xs font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Based in Kelaniya, Sri Lanka · Open to opportunities
            </div>

            {/* Name */}
            <h1 className="text-5xl md:text-7xl font-extrabold font-heading leading-tight mb-4">
              <span className="gradient-text">Ravindu S.</span>
              <br />
              <span className="text-white">Hemachandra</span>
            </h1>

            {/* Typing subtitle */}
            <p className="text-xl md:text-2xl text-gray-400 mb-4 min-h-[2rem]">
              <TypingEffect />
            </p>

            {/* Tagline */}
            <p className="text-gray-500 text-sm md:text-base max-w-xl mx-auto mb-8 leading-relaxed">
              Building end-to-end software — from ML pipelines and data engineering
              to mobile apps and DevOps tooling.{" "}
              <span className="text-gray-300 italic">Let's make that a reality.</span>
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button onClick={() => scrollTo("projects")} className="btn-gradient px-7 py-3 rounded-xl font-semibold text-sm shadow-lg shadow-gray-700/30">
                View Projects
              </button>
              <button onClick={() => scrollTo("writing")} className="px-7 py-3 rounded-xl font-semibold text-sm border border-gray-600/40 text-gray-300 hover:bg-gray-500/10 hover:border-gray-500/50 transition-all flex items-center gap-2">
                <BookOpen className="h-4 w-4" /> Read My Writing
              </button>
              <a href="https://github.com/RavvyS" target="_blank" rel="noopener noreferrer" className="px-7 py-3 rounded-xl font-semibold text-sm border border-white/10 text-gray-400 hover:bg-white/5 hover:text-white transition-all flex items-center gap-2">
                <Github className="h-4 w-4" /> 51 Repos
              </a>
            </div>
          </div>

          {/* Scroll cue */}
          <button
            className="absolute bottom-8 animate-bounce text-gray-500 hover:text-white transition-colors"
            onClick={() => scrollTo("about")}
            aria-label="Scroll down"
          >
            <ChevronDown className="h-8 w-8" />
          </button>
        </div>
      </section>

      {/* ── ABOUT ─────────────────────────────────────── */}
      <section id="about" className="py-24" style={{ background: "#0c0c0c" }}>
        <div className="container mx-auto px-4">
          <div
            ref={aboutContentRef}
            className={cn(
              "max-w-4xl mx-auto transition-all duration-1000 ease-out",
              aboutVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            )}
          >
            {/* Section label */}
            <div className="text-center mb-14">
              <span className="text-xs uppercase tracking-widest text-gray-400 font-semibold">Who I am</span>
              <h2 className="mt-2 text-3xl md:text-4xl font-bold font-heading text-white">About Me</h2>
              <div className="mt-3 mx-auto w-16 h-0.5 bg-gradient-to-r from-gray-500 to-gray-400 rounded-full" />
            </div>

            <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
              {/* Avatar */}
              <div className="flex-shrink-0">
                <div className="w-44 h-44 md:w-56 md:h-56 rounded-full overflow-hidden avatar-ring">
                  <img
                    src="https://auywayc9wlk0qvk2.public.blob.vercel-storage.com/file-BaXiIMwT4zcH7SZIKu4FnAmqRQglyH.svg"
                    alt="Ravindu S Hemachandra"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 text-center md:text-left">
                <div className="space-y-4 text-gray-300 leading-relaxed mb-6">
                  <p>
                    I'm a full-stack software engineer who enjoys working across the entire stack — from
                    data pipelines and machine learning models to mobile apps, backend systems, and
                    the CI/CD infrastructure that ships them.
                  </p>
                  <p>
                    I like picking things apart to understand how they break (and how to stop that from
                    happening), and I{" "}
                    <a href="https://medium.com/@ravindusdc" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:underline">
                      write about what I learn
                    </a>{" "}
                    along the way — covering DevOps, security, ML, and hands-on troubleshooting.
                  </p>
                </div>

                {/* Interest tags */}
                <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-6">
                  {[
                    { icon: "⚙️", label: "ML / Data Engineering" },
                    { icon: "♾️", label: "DevOps & CI/CD" },
                    { icon: "🔐", label: "Application Security" },
                    { icon: "📱", label: "Mobile Development" },
                  ].map((item) => (
                    <span key={item.label} className="flex items-center gap-1.5 text-xs text-gray-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
                      {item.icon} {item.label}
                    </span>
                  ))}
                </div>

                {/* Quick facts */}
                <div className="flex flex-wrap gap-3 justify-center md:justify-start mb-8">
                  <span className="flex items-center gap-1.5 text-sm text-gray-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
                    <GraduationCap className="h-4 w-4 text-gray-400" /> SLIIT · BSc IT
                  </span>
                  <span className="flex items-center gap-1.5 text-sm text-gray-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
                    <MapPin className="h-4 w-4 text-gray-400" /> Kelaniya, Sri Lanka
                  </span>
                  <a
                    href="https://medium.com/@ravindusdc"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm text-gray-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/10 hover:text-white hover:border-white/20 transition-all"
                  >
                    ✍️ Technical Writer on Medium
                  </a>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto md:mx-0">
                  {[
                    { value: "6+",   label: "Projects" },
                    { value: "51",   label: "Public Repos" },
                    { value: "8",    label: "Articles" },
                  ].map((stat) => (
                    <div key={stat.label} className="stat-card">
                      <p className="text-xl font-bold gradient-text font-heading">{stat.value}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider mx-auto max-w-4xl" />

      {/* ── SKILLS ────────────────────────────────────── */}
      <SkillsSection />

      <div className="section-divider mx-auto max-w-4xl" />

      {/* ── PROJECTS ──────────────────────────────────── */}
      <section id="projects" className="py-24" style={{ background: "#0c0c0c" }}>
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <span className="text-xs uppercase tracking-widest text-gray-400 font-semibold">What I've built</span>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold font-heading text-white">Projects</h2>
            <div className="mt-3 mx-auto w-16 h-0.5 bg-gradient-to-r from-gray-500 to-gray-400 rounded-full" />
            <p className="mt-3 text-gray-500 text-sm">
              6 featured · {" "}
              <a href="https://github.com/RavvyS" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:underline">
                51 total on GitHub →
              </a>
            </p>
          </div>

          <div
            ref={projectsContentRef}
            className={cn(
              "max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 transition-all duration-1000 ease-out",
              projectsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            )}
          >
            {PROJECTS.map((project, i) => (
              <div
                key={project.title}
                className="project-card flex flex-col"
                style={{
                  opacity: projectsVisible ? 1 : 0,
                  transform: projectsVisible ? "translateY(0)" : "translateY(20px)",
                  transition: `opacity 0.6s ease ${i * 80}ms, transform 0.6s ease ${i * 80}ms`,
                }}
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <span className="text-2xl">{project.emoji}</span>
                  <span className={cn(
                    "text-xs px-2.5 py-1 rounded-full font-medium flex-shrink-0",
                    project.status === "completed"
                      ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25"
                      : "bg-amber-500/15 text-amber-400 border border-amber-500/25"
                  )}>
                    {project.status === "completed" ? "✓ Done" : "⟳ Ongoing"}
                  </span>
                </div>

                <h3 className="text-sm font-semibold text-white font-heading leading-snug mb-2">
                  {project.title}
                </h3>

                <p className="text-xs text-gray-400 leading-relaxed mb-4 flex-1">
                  {project.description}
                </p>

                {/* Tech badges */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tech.map((t) => (
                    <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-gray-500/10 text-gray-300 border border-gray-600/20">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4 pt-2 border-t border-white/5">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors">
                    <Github className="h-3.5 w-3.5" /> GitHub
                  </a>
                  {project.medium && (
                    <a href={project.medium} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-gray-300 transition-colors">
                      <ExternalLink className="h-3.5 w-3.5" /> Write-up
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider mx-auto max-w-4xl" />

      {/* ── WRITING ───────────────────────────────────── */}
      <WritingSection />

      <div className="section-divider mx-auto max-w-4xl" />

      {/* ── TIMELINE ──────────────────────────────────── */}
      <TimelineSection />

      <div className="section-divider mx-auto max-w-4xl" />

      {/* ── CONTACT ───────────────────────────────────── */}
      <section id="contact" className="py-24" style={{ background: "#131313" }}>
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
                Open to internships, collaborations, and full-time opportunities.
                Let's build something great together!
              </p>
            </div>

            {/* Quick links */}
            <div className="flex flex-wrap justify-center gap-3 mb-10">
              {[
                { label: "ravindusdc@gmail.com", href: "mailto:ravindusdc@gmail.com", icon: "📧" },
                { label: "ravindu.pearlwavelabs.com", href: "https://ravindu.pearlwavelabs.com/", icon: "🌐" },
                { label: "github.com/RavvyS", href: "https://github.com/RavvyS", icon: "🐙" },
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

            <ContactForm />
          </div>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────── */}
      <footer className="py-10 border-t" style={{ background: "#0c0c0c", borderColor: "rgba(99,102,241,0.15)" }}>
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()}{" "}
              <span className="gradient-text font-semibold">Ravindu S. Hemachandra</span>
              {" "}· Built with Next.js &amp; ☕
            </p>
            <div className="flex items-center gap-5">
              {[
                { label: "GitHub", href: "https://github.com/RavvyS", icon: <Github className="h-4 w-4" /> },
                {
                  label: "LinkedIn",
                  href: "https://www.linkedin.com/in/ravindu-s-hemachandra-ba750425a/",
                  icon: (
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                      <path d="M19 0H5a5 5 0 00-5 5v14a5 5 0 005 5h14a5 5 0 005-5V5a5 5 0 00-5-5zM8 19H5V8h3v11zM6.5 6.73a1.77 1.77 0 110-3.54 1.77 1.77 0 010 3.54zM20 19h-3v-5.6c0-3.37-4-3.12-4 0V19h-3V8h3v1.77C14.39 7.33 20 7.17 20 12.7V19z" />
                    </svg>
                  ),
                },
                {
                  label: "Medium",
                  href: "https://medium.com/@ravindusdc",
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
