"use client";

import { motion, useScroll, useSpring } from "framer-motion";

import {
  Award,
  BookOpenCheck,
  BriefcaseBusiness,
  GraduationCap,
  ShieldCheck,
  Users,
} from "lucide-react";

import { useRef } from "react";
import Reveal from "./Reveal";

const experiences = [
  {
    period: "Jan 2026 — Present",
    role: "Administration, Legal & Financing",
    company: "PT BPRS Berkah Dana Fadhlillah (Perseroda)",
    location: "Kampar, Riau",
    points: [
      "Managed and verified 50+ financing files in line with procedures and legal requirements.",
      "Prepared recurring financing reports and maintained an administration process with no major findings.",
      "Coordinated financing documents with notaries and safeguarded all legal and collateral records.",
    ],
  },
  {
    period: "Jul 2025 — Sep 2025",
    role: "Front-End Developer",
    company: "Politeknik Kampar",
    location: "Kampar, Riau",
    points: [
      "Developed 3+ Laravel and Bootstrap academic dashboards used by 500+ students across three departments.",
      "Reduced frontend load time by up to 45% while improving responsive access on mobile and desktop.",
    ],
  },
  {
    period: "Feb 2025 — Jul 2025",
    role: "Frontend & Backend Developer Intern",
    company: "Dicoding x DBS Foundation",
    location: "Independent Study Program",
    points: [
      "Built a responsive Laravel and JavaScript capstone application tested by more than 100 users.",
      "Collaborated with 5+ developers in Agile sprints, improving delivery speed by 30% and achieving sprint targets.",
      "Improved UI/UX outcomes that increased engagement by up to 40%.",
    ],
  },
];

const credentials = [
  {
    icon: GraduationCap,
    title: "D3 Informatics Engineering",
    detail: "Politeknik Kampar · GPA 3.80/4.00 · top graduate",
  },
  {
    icon: ShieldCheck,
    title: "General OHS Expert",
    detail: "Kemnaker RI authority credential · June 2026",
  },
  {
    icon: BookOpenCheck,
    title: "Certified & published",
    detail: "BNSP Junior Web Programmer · Excel 100/A · ISBN author",
  },
  {
    icon: Users,
    title: "Leadership",
    detail: "HIMATIF Vice Chair · led 50+ members and cross-division programs",
  },
];

export default function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 65%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 25,
    mass: 0.3,
  });

  return (
    <section id="experience" className="relative overflow-hidden">
      <div className="section-shell">
        <div className="mb-12 flex flex-col gap-4 border-b border-[var(--border)] pb-7 sm:flex-row sm:items-end sm:justify-between">
        <Reveal>
          <span className="eyebrow">Professional journey</span>
          <h2 className="section-title mt-3 max-w-3xl">
            Experience shaped by <span className="gradient-text">curiosity and responsibility.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="max-w-sm text-sm leading-7 text-slate-500 dark:text-slate-400 sm:text-right">
            A journey across software development, administration, leadership, and workplace safety.
          </p>
        </Reveal>
        </div>

        <div ref={timelineRef} className="relative mx-auto mt-14 max-w-5xl">
          <div className="absolute bottom-0 left-[19px] top-0 w-px bg-black/10 md:left-1/2 dark:bg-white/10" />

          <motion.div
            style={{
              scaleY,
            }}
            className="absolute bottom-0 left-[18px] top-0 w-[3px] origin-top rounded-full bg-gradient-to-b from-violet-500 via-pink-500 to-cyan-400 md:left-[calc(50%_-_1px)]"
          />

          <div className="space-y-8 md:space-y-0">
            {experiences.map((experience, index) => (
              <motion.article
                key={experience.company + experience.period}
                initial={{
                  opacity: 0,
                  x: index % 2 === 0 ? -42 : 42,
                  y: 24,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                transition={{
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={
                  "relative pl-14 md:w-1/2 md:pb-12 " +
                  (index % 2 === 0
                    ? "md:pr-12 md:pl-0 md:text-right"
                    : "md:ml-auto md:pl-12")
                }
              >
                <motion.span
                  whileInView={{
                    scale: [0.6, 1.35, 1],
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    duration: 0.55,
                    delay: 0.1,
                  }}
                  className={
                    "absolute left-2.5 top-7 z-10 flex h-5 w-5 items-center justify-center rounded-full border-4 border-[var(--background)] bg-violet-500 shadow-[0_0_0_5px_rgba(109,74,255,0.12)] md:left-auto " +
                    (index % 2 === 0 ? "md:-right-2.5" : "md:-left-2.5")
                  }
                />

                <motion.div
                  whileHover={{
                    y: -6,
                    rotateX: 1.5,
                    rotateY: index % 2 === 0 ? -1.5 : 1.5,
                  }}
                  transition={{
                    duration: 0.25,
                  }}
                  className="premium-panel group rounded-[1.7rem] p-6 text-left transition-shadow hover:shadow-2xl hover:shadow-violet-500/10"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-full bg-violet-500/10 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.13em] text-violet-700 dark:text-violet-300">
                      {experience.period}
                    </span>

                    <BriefcaseBusiness className="h-5 w-5 text-pink-500 transition group-hover:rotate-6 group-hover:scale-110" />
                  </div>

                  <h3 className="mt-5 text-xl font-extrabold tracking-tight">
                    {experience.role}
                  </h3>

                  <p className="mt-1 text-sm font-bold text-violet-600 dark:text-violet-300">
                    {experience.company}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    {experience.location}
                  </p>

                  <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
                    {experience.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-violet-500 to-pink-500" />

                        {point}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {credentials.map((credential, index) => {
            const Icon = credential.icon;

            return (
              <Reveal key={credential.title} delay={index * 0.08}>
                <motion.div
                  whileHover={{
                    y: -7,
                    scale: 1.015,
                  }}
                  transition={{
                    duration: 0.24,
                  }}
                  className="premium-panel group h-full rounded-[1.6rem] p-5"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/15 to-pink-500/15 text-violet-600 dark:text-violet-300">
                    <Icon className="h-5 w-5 transition duration-300 group-hover:rotate-6 group-hover:scale-110" />
                  </span>

                  <h3 className="mt-4 text-sm font-extrabold">
                    {credential.title}
                  </h3>

                  <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">
                    {credential.detail}
                  </p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.15} className="mt-8">
          <div className="premium-panel flex flex-col items-center justify-between gap-4 rounded-[1.7rem] p-5 text-center sm:flex-row sm:text-left">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-500 text-white shadow-lg shadow-amber-500/20">
                <Award className="h-6 w-6" />
              </span>

              <div>
                <p className="font-extrabold">
                  National achievement & academic distinction
                </p>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  SDM Palm Oil Scholarship (top 10%), national scientific
                  writing winner in AR technology, and author of “Pengantar
                  Sistem Digital”.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
