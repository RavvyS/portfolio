"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";
import { Github, Linkedin, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#timeline" },
  { label: "Writing", href: "#writing" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({ profile }: { profile: { github: string; linkedin: string; medium: string } }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      setActiveSection("about");
      const sections = NAV_LINKS.map((l) => l.href.replace("#", ""));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    const id = href.replace("#", "");
    const el = id === "home" ? document.body : document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4 pointer-events-none">
      <nav
        className={cn(
          "pointer-events-auto w-full max-w-5xl transition-all duration-500 rounded-2xl",
          (scrolled || menuOpen) ? "nav-glass shadow-2xl shadow-black/20" : "bg-transparent"
        )}
      >
        <div className="px-4 md:px-6">
          <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => scrollTo("#home")}
            className="text-xl font-bold font-heading gradient-text hover:scale-105 transition-transform"
          >
            RS
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                  activeSection === link.href.replace("#", "")
                    ? "text-gray-200 bg-gray-500/15"
                    : "text-gray-500 hover:text-white hover:bg-white/5"
                )}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-2">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
              className="hidden sm:flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 hover:text-white hover:bg-white/10 transition-all">
              <Linkedin className="h-4 w-4" />
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"
              className="hidden sm:flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 hover:text-white hover:bg-white/10 transition-all">
              <Github className="h-4 w-4" />
            </a>
            <a href={profile.medium} target="_blank" rel="noopener noreferrer" aria-label="Medium"
              className="hidden sm:flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 hover:text-white hover:bg-white/10 transition-all">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
              </svg>
            </a>
            <button onClick={() => setMenuOpen((v) => !v)}
              className="md:hidden h-9 w-9 flex items-center justify-center rounded-lg text-gray-500 hover:text-white hover:bg-white/10 transition-all"
              aria-label="Toggle menu" aria-expanded={menuOpen}>
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden border-t border-white/10 py-3 px-2">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <button key={link.href} onClick={() => scrollTo(link.href)}
                className={cn(
                  "text-left px-4 py-2 rounded-lg text-sm font-medium transition-all",
                  activeSection === link.href.replace("#", "")
                    ? "text-gray-200 bg-gray-500/15"
                    : "text-gray-500 hover:text-white hover:bg-white/5"
                )}>
                {link.label}
              </button>
            ))}
            <div className="flex gap-2 px-4 pt-2 mt-2 border-t border-white/5">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white"><Linkedin className="h-5 w-5" /></a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white"><Github className="h-5 w-5" /></a>
            </div>
          </div>
        </div>
      )}
      </nav>
      <ThemeToggle />
    </div>
  );
}
