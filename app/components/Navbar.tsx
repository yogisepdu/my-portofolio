"use client";

import { AnimatePresence, motion } from "framer-motion";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import DarkModeToggle from "./DarkModeToggle";
import SoundControl from "./SoundControl";

const navItems = [
  {
    label: "Home",
    href: "#home",
  },
  {
    label: "About",
    href: "#about",
  },
  {
    label: "Experience",
    href: "#experience",
  },
  {
    label: "Skills",
    href: "#skills",
  },
  {
    label: "Projects",
    href: "#project",
  },
  {
    label: "Contact",
    href: "#contact",
  },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <motion.header
      initial={{
        y: -90,
        opacity: 0,
      }}
      animate={{
        y: 0,
        opacity: 1,
      }}
      transition={{
        delay: 2.35,
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5"
    >
      <nav
        aria-label="Primary navigation"
        className={
          "mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-4 transition-all duration-300 sm:px-5 " +
          (scrolled
            ? "h-16 border-black/10 bg-white/80 shadow-lg shadow-slate-900/5 backdrop-blur-2xl dark:border-white/10 dark:bg-[#0b0e1a]/80"
            : "h-[72px] border-transparent bg-transparent")
        }
      >
        <a
          href="#home"
          aria-label="Yogi Sepdu home"
          className="group flex items-center gap-3"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 text-sm font-black text-white shadow-lg shadow-violet-500/20 transition group-hover:-rotate-6 group-hover:scale-105 dark:bg-white dark:text-slate-950">
            YS
          </span>

          <span className="hidden text-sm font-extrabold tracking-tight sm:block">
            Yogi Sepdu
            <span className="text-violet-500">.</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 rounded-full border border-black/5 bg-white/45 p-1 text-sm font-semibold text-slate-600 backdrop-blur-lg md:flex dark:border-white/5 dark:bg-white/[0.03] dark:text-slate-300">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="block rounded-full px-3 py-2 transition hover:bg-white hover:text-slate-950 hover:shadow-sm dark:hover:bg-white/10 dark:hover:text-white"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <SoundControl />

          <DarkModeToggle />

          <button
            type="button"
            onClick={() => {
              setMenuOpen((open) => !open);
            }}
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/70 text-slate-700 backdrop-blur-xl md:hidden dark:border-white/10 dark:bg-white/5 dark:text-white"
          >
            {menuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{
              opacity: 0,
              y: -12,
              scale: 0.98,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: -12,
              scale: 0.98,
            }}
            transition={{
              duration: 0.22,
            }}
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-black/10 bg-white/90 p-2 shadow-2xl backdrop-blur-2xl md:hidden dark:border-white/10 dark:bg-[#0b0e1a]/95"
          >
            {navItems.map((item, index) => (
              <motion.a
                key={item.href}
                href={item.href}
                onClick={() => {
                  setMenuOpen(false);
                }}
                initial={{
                  opacity: 0,
                  x: -12,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  delay: index * 0.04,
                }}
                className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/5"
              >
                {item.label}

                <span className="text-violet-500">↗</span>
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
