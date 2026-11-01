"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Monitor, Moon, Sun } from "lucide-react";

const options = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
];

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="theme-selector" role="group" aria-label="Page appearance">
      {options.map(({ value, label, icon: Icon }) => (
        <button key={value} type="button" className="theme-option" disabled={!mounted}
          onClick={() => setTheme(value)} aria-pressed={mounted && theme === value}
          title={value === "system" ? "Follow your device’s appearance" : `Use ${label.toLowerCase()} theme`}>
          <Icon className="h-4 w-4" aria-hidden="true" />
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}
