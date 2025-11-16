"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function DarkModeToggle() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const root = document.documentElement;
    if (isDark) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [isDark]);

  if (!mounted) return null;

  return (
    <button
      onClick={() => setIsDark(!isDark)}
      className="
        relative w-14 h-7 flex items-center 
        bg-gray-300 dark:bg-gray-700 
        rounded-full px-1 transition
      "
    >
      {/* Icon track */}
      <Sun className="absolute left-1 text-yellow-500 w-4 h-4 opacity-90" />
      <Moon className="absolute right-1 text-blue-300 w-4 h-4 opacity-90" />

      {/* Sliding ball */}
      <div
        className={`
          w-6 h-6 bg-white dark:bg-gray-900 
          rounded-full shadow 
          transform transition-all duration-300
          ${isDark ? "translate-x-7" : "translate-x-0"}
        `}
      />
    </button>
  );
}
