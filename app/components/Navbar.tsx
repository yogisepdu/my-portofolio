"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import DarkModeToggle from "./DarkModeToggle";
import SoundControl from "./SoundControl";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#project" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-22% 0px -58% 0px", threshold: [0, 0.15, 0.35, 0.6] },
    );

    navItems.forEach(({ href }) => {
      const section = document.querySelector(href);
      if (section) observer.observe(section);
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.75, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5"
    >
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-3 transition-all duration-300 sm:px-5 ${
          scrolled
            ? "nav-glass h-16 border-black/10 bg-white/80 shadow-lg shadow-slate-900/5 backdrop-blur-2xl dark:border-white/10 dark:bg-[#0b0e1a]/85"
            : "h-[72px] border-transparent bg-transparent"
        }`}
      >
        <a href="#home" onClick={closeMenu} aria-label="Yogi Sepdu home" className="group flex shrink-0 items-center gap-3">
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 text-sm font-black text-white shadow-lg shadow-violet-500/20 transition duration-300 group-hover:-rotate-6 group-hover:scale-105 dark:bg-white dark:text-slate-950">
            YS
            <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-400 dark:border-[#0b0e1a]" />
          </span>
          <span className="hidden text-sm font-extrabold tracking-tight sm:block">
            Yogi Sepdu<span className="text-violet-500">.</span>
            <span className="mt-0.5 block text-[9px] font-bold uppercase tracking-[0.19em] text-slate-400">Portfolio · 2027</span>
          </span>
        </a>

        <ul className="hidden items-center gap-0.5 rounded-full border border-black/5 bg-white/55 p-1 text-[12px] font-bold text-slate-600 backdrop-blur-lg lg:flex dark:border-white/5 dark:bg-white/[0.035] dark:text-slate-300">
          {navItems.map((item) => {
            const sectionId = item.href.slice(1);
            const active = activeSection === sectionId;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={active ? "location" : undefined}
                  className={`relative block rounded-full px-3 py-2 transition duration-200 ${active ? "text-violet-700 dark:text-violet-200" : "hover:bg-white hover:text-slate-950 dark:hover:bg-white/10 dark:hover:text-white"}`}
                >
                  {active && <motion.span layoutId="active-nav" className="absolute inset-0 rounded-full bg-violet-500/10 ring-1 ring-violet-500/10" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                  <span className="relative">{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <SoundControl />
          <DarkModeToggle />
          <a href="#contact" className="hidden h-10 items-center gap-1.5 rounded-full bg-slate-950 px-4 text-xs font-extrabold text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-500/20 sm:inline-flex dark:bg-white dark:text-slate-950">
            Let&apos;s talk <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <button type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation" className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/70 text-slate-700 backdrop-blur-xl transition hover:border-violet-500/30 lg:hidden dark:border-white/10 dark:bg-white/5 dark:text-white">
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.button aria-label="Close navigation menu overlay" className="fixed inset-0 -z-10 bg-slate-950/25 backdrop-blur-[2px] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeMenu} />
            <motion.nav id="mobile-navigation" aria-label="Mobile navigation" initial={{ opacity: 0, y: -12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -12, scale: 0.98 }} transition={{ duration: 0.22 }} className="nav-glass mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-black/10 bg-white/95 p-2 shadow-2xl backdrop-blur-2xl md:hidden dark:border-white/10 dark:bg-[#0b0e1a]/95">
              {navItems.map((item, index) => {
                const active = activeSection === item.href.slice(1);
                return (
                  <motion.a key={item.href} href={item.href} onClick={closeMenu} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.035 }} className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-bold transition ${active ? "bg-violet-500/10 text-violet-700 dark:text-violet-200" : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/5"}`}>
                    {item.label}<ArrowUpRight className="h-4 w-4 text-violet-500" />
                  </motion.a>
                );
              })}
              <a href="#contact" onClick={closeMenu} className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 py-3 text-sm font-extrabold text-white dark:bg-white dark:text-slate-950">Start a conversation <ArrowUpRight className="h-4 w-4" /></a>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
