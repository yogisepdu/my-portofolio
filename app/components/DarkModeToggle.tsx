"use client";

import { Moon, Sun } from "lucide-react";

import { useEffect, useSyncExternalStore } from "react";

const themeEvent = "portfolio-theme-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);

  window.addEventListener(themeEvent, callback);

  return () => {
    window.removeEventListener("storage", callback);

    window.removeEventListener(themeEvent, callback);
  };
}

function getSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerSnapshot() {
  return false;
}

export default function DarkModeToggle() {
  const isDark = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  useEffect(() => {
    window.dispatchEvent(new Event(themeEvent));
  }, []);

  const toggleTheme = () => {
    const nextDark = !document.documentElement.classList.contains("dark");

    document.documentElement.classList.toggle("dark", nextDark);

    localStorage.setItem("portfolio-theme", nextDark ? "dark" : "light");

    window.dispatchEvent(new Event(themeEvent));
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className=" group relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-black/10 bg-white/70 text-slate-700 shadow-sm backdrop-blur-xl transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:text-white "
    >
      <Sun
        className={` absolute h-[18px] w-[18px] transition duration-500 ${ isDark ? "scale-0 rotate-90 opacity-0" : "scale-100 rotate-0 opacity-100" } `}
      />

      <Moon
        className={` absolute h-[18px] w-[18px] transition duration-500 ${ isDark ? "scale-100 rotate-0 opacity-100" : "scale-0 -rotate-90 opacity-0" } `}
      />

      <span
        className=" absolute inset-0 -z-10 scale-0 rounded-full bg-violet-500/15 transition duration-300 group-hover:scale-100 "
      />
    </button>
  );
}
