"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Images,
  Monitor,
  Play,
  Plus,
  Smartphone,
  X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import Reveal from "./Reveal";

type GalleryImage = {
  src: string;
  alt: string;
  label: string;
  device: "desktop" | "android";
};

type FeaturedProject = {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  url: string;
  accent: "violet" | "cyan";
  highlights: string[];
  tags: string[];
  images: GalleryImage[];
};

const featuredProjects: FeaturedProject[] = [
  {
    number: "01",
    title: "E-TimeSheet",
    subtitle: "Workforce & Timesheet Management",
    description:
      "A web and Android-based time sheet solution designed to help teams manage operational activities, record work reports, and review time sheet history through a centralized experience.",
    url: "https://ruangdev.web-id.id/",
    accent: "violet",
    highlights: [
      "Web-based operational dashboard",
      "Digital time sheet submission and history",
      "Companion Android application",
    ],
    tags: ["Web Application", "Android", "Timesheet", "Management System"],
    images: [
      { src: "/projects/e-timesheet/desktop-dashboard.png", alt: "E-TimeSheet desktop dashboard", label: "Dashboard", device: "desktop" },
      { src: "/projects/e-timesheet/desktop-timesheet.png", alt: "E-TimeSheet time sheet management page", label: "Timesheet Management", device: "desktop" },
      { src: "/projects/e-timesheet/desktop-login.png", alt: "E-TimeSheet administrator login page", label: "Administrator Login", device: "desktop" },
      { src: "/projects/e-timesheet/android-login.jpeg", alt: "E-TimeSheet Android login screen", label: "Android Login", device: "android" },
      { src: "/projects/e-timesheet/android-dashboard.jpeg", alt: "E-TimeSheet Android dashboard", label: "Android Dashboard", device: "android" },
      { src: "/projects/e-timesheet/android-home.jpeg", alt: "E-TimeSheet Android home screen", label: "Android Home", device: "android" },
      { src: "/projects/e-timesheet/android-timesheet-form.jpeg", alt: "E-TimeSheet Android time sheet form", label: "Timesheet Form", device: "android" },
      { src: "/projects/e-timesheet/android-history.jpeg", alt: "E-TimeSheet Android time sheet history", label: "Timesheet History", device: "android" },
      { src: "/projects/e-timesheet/android-profile.jpeg", alt: "E-TimeSheet Android profile screen", label: "Android Profile", device: "android" },
    ],
  },
  {
    number: "02",
    title: "TunasBimbel",
    subtitle: "Digital Learning Platform",
    description:
      "An online learning platform that brings learning content, student activities, and administration into one place, supported by a responsive website and an Android experience.",
    url: "https://tunas.web-id.id/",
    accent: "cyan",
    highlights: [
      "Learning platform and public landing page",
      "Administrator dashboard and learning statistics",
      "Android experience for learners",
    ],
    tags: ["Web Application", "Android", "E-Learning", "Education"],
    images: [
      { src: "/projects/tunas-bimbel/desktop-landing.png", alt: "TunasBimbel website landing page", label: "Landing Page", device: "desktop" },
      { src: "/projects/tunas-bimbel/desktop-dashboard.png", alt: "TunasBimbel administrator dashboard", label: "Admin Dashboard", device: "desktop" },
      { src: "/projects/tunas-bimbel/desktop-statistics.png", alt: "TunasBimbel learning statistics dashboard", label: "Learning Statistics", device: "desktop" },
      { src: "/projects/tunas-bimbel/desktop-platform-overview.png", alt: "TunasBimbel platform overview section", label: "Platform Overview", device: "desktop" },
      { src: "/projects/tunas-bimbel/desktop-learning-features.png", alt: "TunasBimbel learning features section", label: "Learning Features", device: "desktop" },
      { src: "/projects/tunas-bimbel/desktop-faq.png", alt: "TunasBimbel frequently asked questions page", label: "FAQ", device: "desktop" },
      { src: "/projects/tunas-bimbel/desktop-login.png", alt: "TunasBimbel administrator login page", label: "Administrator Login", device: "desktop" },
      { src: "/projects/tunas-bimbel/desktop-dashboard-detail.png", alt: "TunasBimbel detailed dashboard view", label: "Dashboard Detail", device: "desktop" },
      { src: "/projects/tunas-bimbel/android-login.jpeg", alt: "TunasBimbel Android login screen", label: "Android Login", device: "android" },
      { src: "/projects/tunas-bimbel/android-dashboard.jpeg", alt: "TunasBimbel Android dashboard", label: "Android Dashboard", device: "android" },
      { src: "/projects/tunas-bimbel/android-courses.jpeg", alt: "TunasBimbel Android courses screen", label: "Learning Courses", device: "android" },
      { src: "/projects/tunas-bimbel/android-profile.jpeg", alt: "TunasBimbel Android profile screen", label: "Android Profile", device: "android" },
    ],
  },
];

const projects = [
  {
    img: "/work-1.jpg",
    title: "Palm Leaf Disease Detection",
    description:
      "An end-to-end AI-assisted diagnostic experience that connects a responsive image-upload interface, a Laravel REST API, and a Hugging Face machine-learning model.",
    link: "https://github.com/wahyureinaldyxo/Sistem-Deteksi-Penyakit-dan-kelainan-pada-Daun-Pohon-Kelapa-Sawit",
    tags: ["Laravel", "Machine Learning", "REST API"],
  },
  {
    img: "/work-2.jpg",
    title: "Recognition of Prior Learning System",
    description:
      "A Politeknik Kampar admissions platform with document processing, application validation, participant information, and an administrative dashboard.",
    link: "https://github.com/yogisepdu/SI-RPL",
    tags: ["Laravel", "MySQL", "Dashboard"],
  },
  {
    img: "/work-3.jpg",
    title: "Ular Tangga Sehat",
    description:
      "An interactive Android education game built in Unity, combining custom assets, a board system, digital dice, and approachable health-learning mechanics.",
    link: "https://github.com/yogisepdu/Ular-Tangga-Sehat",
    tags: ["Unity", "Android", "Game"],
  },
  {
    img: "/work-4.jpg",
    title: "Tetris Polkam",
    description:
      "A Politeknik Kampar-themed Tetris game with custom grid logic, collision detection, and visual effects designed in Unity Engine.",
    link: "https://www.youtube.com/watch?v=kLiqdXGYYfk",
    tags: ["Unity", "C#", "Game"],
    video: true,
  },
  {
    img: "/work-6.jpg",
    title: "Campus E-Learning API",
    description:
      "A modular Laravel 12 and Sanctum REST API covering students, lecturers, courses, discussion forums, assignment submissions, and academic reporting.",
    link: "https://github.com/yogisepdu/e-learning-api",
    tags: ["Laravel 12", "Sanctum", "REST API"],
  },
  {
    img: "/work-6.jpg",
    title: "Go Classes & Tasks API",
    description:
      "A clean Golang HTTP API for managing class and task data with in-memory storage and a simple CRUD structure suitable for microservice foundations.",
    link: "https://github.com/yogisepdu/go-api",
    tags: ["Golang", "net/http", "Backend"],
  },
  {
    img: "/work-7.png",
    title: "MAP-PERSONIL PTPN 4",
    description:
      "A full-stack personnel-management application built with Laravel 12, Filament, and Tailwind CSS for managing employee records at PTPN 4 Regional 3.",
    link: "https://github.com/yogisepdu/map-personil",
    tags: ["Laravel 12", "Filament", "Tailwind"],
  },
  {
    img: "/work-8.png",
    title: "My-Course Platform",
    description:
      "A responsive online learning platform for managing materials, schedules, quizzes, assessments, and participant progress in one coherent experience.",
    link: "https://github.com/yogisepdu/my-course",
    tags: ["Laravel 12", "E-Learning", "MySQL"],
  },
];

type ActiveGallery = { project: FeaturedProject; index: number } | null;

export default function Work() {
  const [showAll, setShowAll] = useState(false);
  const [activeGallery, setActiveGallery] = useState<ActiveGallery>(null);
  const visibleProjects = showAll ? projects : projects.slice(0, 6);

  const galleryProject = activeGallery?.project;

  useEffect(() => {
    if (!galleryProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveGallery(null);
      if (event.key === "ArrowRight") {
        setActiveGallery((current) => current ? { ...current, index: (current.index + 1) % current.project.images.length } : null);
      }
      if (event.key === "ArrowLeft") {
        setActiveGallery((current) => current ? { ...current, index: (current.index - 1 + current.project.images.length) % current.project.images.length } : null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [galleryProject]);

  const openGallery = (project: FeaturedProject, index = 0) => setActiveGallery({ project, index });
  const currentImage = activeGallery?.project.images[activeGallery.index];

  return (
    <section id="project" className="relative scroll-mt-24">
      <div className="section-shell">
        <Reveal className="mb-12 flex flex-col justify-between gap-5 border-b border-[var(--border)] pb-7 md:flex-row md:items-end">
          <div>
            <span className="eyebrow">Selected work · 10 projects</span>
            <h2 className="section-title mt-3">
              Digital products made to <span className="gradient-text">make a difference.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-500 md:text-right dark:text-slate-400">
            Two featured applications, followed by eight more projects across web development, APIs, education, and interactive experiences.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-violet-600 dark:text-violet-300">Featured projects</span>
              <h3 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">Recently added to my portfolio</h3>
            </div>
            <span className="rounded-full border border-violet-500/15 bg-violet-500/[0.07] px-3 py-1.5 text-xs font-bold text-violet-700 dark:text-violet-200">02 featured applications</span>
          </div>
        </Reveal>

        <div className="grid gap-6">
          {featuredProjects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.65, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative isolate overflow-hidden rounded-[2rem] border bg-white/75 shadow-[0_24px_80px_-48px_rgba(40,30,90,0.35)] backdrop-blur-xl dark:bg-slate-950/55 ${project.accent === "violet" ? "border-violet-500/15" : "border-cyan-500/15"}`}
            >
              <div className={`pointer-events-none absolute -right-24 -top-28 -z-10 h-80 w-80 rounded-full blur-3xl ${project.accent === "violet" ? "bg-violet-500/10" : "bg-cyan-400/10"}`} />
              <div className="grid lg:grid-cols-[0.92fr_1.08fr]">
                <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                  <div className="flex items-center gap-3">
                    <span className={`flex h-10 w-10 items-center justify-center rounded-2xl text-sm font-black ${project.accent === "violet" ? "bg-violet-500/10 text-violet-600 dark:text-violet-300" : "bg-cyan-500/10 text-cyan-700 dark:text-cyan-300"}`}>{project.number}</span>
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-slate-400">Featured application</span>
                  </div>
                  <h3 className="mt-6 text-3xl font-black tracking-[-0.045em] sm:text-4xl">{project.title}</h3>
                  <p className={`mt-2 text-sm font-bold ${project.accent === "violet" ? "text-violet-600 dark:text-violet-300" : "text-cyan-700 dark:text-cyan-300"}`}>{project.subtitle}</p>
                  <p className="mt-5 max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-300">{project.description}</p>

                  <ul className="mt-5 grid gap-2">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                        <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${project.accent === "violet" ? "text-violet-500" : "text-cyan-500"}`} />
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-slate-200/80 bg-white/70 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wide text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">{tag}</span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <a href={project.url} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-extrabold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl ${project.accent === "violet" ? "bg-gradient-to-r from-violet-600 to-fuchsia-500 shadow-violet-500/20" : "bg-gradient-to-r from-cyan-600 to-blue-500 shadow-cyan-500/20"}`}>
                      Live Preview <ExternalLink className="h-4 w-4" />
                    </a>
                    <button type="button" onClick={() => openGallery(project)} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/75 px-5 py-3 text-sm font-extrabold text-slate-700 transition hover:-translate-y-1 hover:border-violet-400/50 hover:text-violet-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:hover:text-violet-300">
                      <Images className="h-4 w-4" /> View Screenshots <span className="text-xs text-slate-400">({project.images.length})</span>
                    </button>
                  </div>
                </div>

                <div className="relative min-h-[310px] overflow-hidden p-3 sm:min-h-[390px] sm:p-5 lg:min-h-[470px]">
                  <div className={`absolute inset-3 rounded-[1.5rem] opacity-90 ${project.accent === "violet" ? "bg-gradient-to-br from-violet-500/15 via-fuchsia-400/10 to-slate-100 dark:to-slate-900" : "bg-gradient-to-br from-cyan-400/15 via-blue-400/10 to-slate-100 dark:to-slate-900"}`} />
                  <button type="button" onClick={() => openGallery(project)} aria-label={`Open ${project.title} screenshots`} className="absolute inset-3 overflow-hidden rounded-[1.5rem] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-500">
                    <Image src={project.images[0].src} alt={project.images[0].alt} fill priority={index === 0} sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover object-top transition duration-700 group-hover:scale-[1.025]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-slate-950/5" />
                    <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-slate-950/50 px-4 py-2 text-xs font-bold text-white backdrop-blur-xl"><Monitor className="h-3.5 w-3.5" /> Desktop preview</span>
                    <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-950 shadow-xl transition group-hover:scale-110"><ArrowUpRight className="h-5 w-5" /></span>
                  </button>
                  <button type="button" onClick={() => openGallery(project, project.images.findIndex((item) => item.device === "android"))} aria-label={`View ${project.title} Android screenshots`} className="absolute bottom-7 right-7 z-10 h-36 w-[76px] overflow-hidden rounded-[1.15rem] border-[4px] border-slate-950 bg-white shadow-2xl transition duration-500 hover:-translate-y-2 hover:rotate-0 sm:bottom-9 sm:right-9 sm:h-44 sm:w-[92px] sm:rounded-[1.35rem] lg:bottom-10 lg:right-10 lg:h-48 lg:w-[100px]" style={{ transform: "rotate(5deg)" }}>
                    <Image src={project.images.find((item) => item.device === "android")?.src ?? project.images[0].src} alt={`${project.title} Android preview`} fill sizes="100px" className="object-cover object-top" />
                  </button>
                  <div className="absolute left-7 top-7 z-10 inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/85 px-3 py-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-700 shadow-lg backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/75 dark:text-slate-200"><Smartphone className="h-3.5 w-3.5" /> Web + Android</div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <Reveal delay={0.08} className="mt-16 flex flex-col gap-2">
          <span className="eyebrow">The rest of the collection</span>
          <h3 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">Eight more projects & experiments</h3>
          <p className="max-w-2xl text-sm leading-7 text-slate-500 dark:text-slate-400">Eight additional projects from software development, APIs, educational applications, and interactive experiments.</p>
        </Reveal>

        <motion.div layout className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <motion.article
                layout
                key={project.title}
                initial={{ opacity: 0, y: 35, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.96 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="premium-panel group relative flex h-full flex-col overflow-hidden rounded-[1.75rem]"
              >
                <div className="relative m-2 mb-0 aspect-[16/10] overflow-hidden rounded-[1.35rem] bg-slate-200 dark:bg-slate-800">
                  <Image src={project.img} alt={project.title} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent opacity-70 transition group-hover:opacity-90" />
                  <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-slate-950/45 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-lg">Project {String(index + 3).padStart(2, "0")}</span>
                  <a href={project.link} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`} className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-white text-slate-950 opacity-0 shadow-xl transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100"><ArrowUpRight className="h-5 w-5" /></a>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-4 flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="rounded-full bg-violet-500/[0.08] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-violet-700 dark:text-violet-300">{tag}</span>)}</div>
                  <h3 className="text-xl font-extrabold leading-tight tracking-tight">{project.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-slate-500 dark:text-slate-400">{project.description}</p>
                  <a href={project.link} target="_blank" rel="noreferrer" className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-extrabold text-slate-800 transition hover:text-violet-600 dark:text-white dark:hover:text-violet-300">
                    {project.video ? <Play className="h-4 w-4" /> : <Github className="h-4 w-4" />}
                    {project.video ? "Watch demo" : "View repository"}
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal delay={0.1} className="mt-12 text-center">
          <button type="button" onClick={() => setShowAll((current) => !current)} className="group inline-flex items-center gap-3 rounded-full border border-black/10 bg-white/60 px-6 py-3.5 text-sm font-extrabold shadow-sm backdrop-blur-xl transition hover:-translate-y-1 hover:border-violet-500/30 hover:shadow-xl dark:border-white/10 dark:bg-white/5">
            <Plus className={`h-4 w-4 transition duration-300 ${showAll ? "rotate-45" : ""}`} />
            {showAll ? "Show fewer projects" : "See all 8 existing projects"}
          </button>
        </Reveal>
      </div>

      <AnimatePresence>
        {activeGallery && currentImage && (
          <motion.div className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/90 p-3 backdrop-blur-xl sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveGallery(null); }}>
            <motion.div role="dialog" aria-modal="true" aria-label={`${activeGallery.project.title} screenshot gallery`} initial={{ opacity: 0, y: 24, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18, scale: 0.98 }} transition={{ duration: 0.25 }} className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0c1020] text-white shadow-2xl sm:rounded-[2rem]">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-4 sm:px-6">
                <div className="min-w-0"><p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-violet-300">Project gallery</p><h3 className="mt-1 truncate text-lg font-extrabold sm:text-xl">{activeGallery.project.title}</h3></div>
                <button type="button" onClick={() => setActiveGallery(null)} aria-label="Close gallery" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:bg-white/15"><X className="h-5 w-5" /></button>
              </div>
              <div className="relative flex min-h-0 flex-1 items-center justify-center bg-black/20 p-3 sm:p-5">
                <button type="button" onClick={() => setActiveGallery({ ...activeGallery, index: (activeGallery.index - 1 + activeGallery.project.images.length) % activeGallery.project.images.length })} aria-label="Previous screenshot" className="absolute left-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-slate-950/70 text-white backdrop-blur transition hover:bg-violet-600 sm:left-5"><ArrowLeft className="h-5 w-5" /></button>
                <div className="relative h-[48vh] w-full max-w-5xl sm:h-[58vh]">
                  <Image key={currentImage.src} src={currentImage.src} alt={currentImage.alt} fill sizes="(max-width: 768px) 95vw, 80vw" className="object-contain" />
                </div>
                <button type="button" onClick={() => setActiveGallery({ ...activeGallery, index: (activeGallery.index + 1) % activeGallery.project.images.length })} aria-label="Next screenshot" className="absolute right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-slate-950/70 text-white backdrop-blur transition hover:bg-violet-600 sm:right-5"><ArrowRight className="h-5 w-5" /></button>
              </div>
              <div className="flex items-center justify-between gap-3 px-4 pb-2 sm:px-6"><div className="min-w-0"><p className="truncate text-sm font-bold">{currentImage.label}</p><p className="mt-0.5 text-xs text-slate-400">{currentImage.device === "desktop" ? "Desktop interface" : "Android application"}</p></div><span className="shrink-0 text-xs font-bold tabular-nums text-slate-400">{String(activeGallery.index + 1).padStart(2, "0")} / {String(activeGallery.project.images.length).padStart(2, "0")}</span></div>
              <div className="flex gap-2 overflow-x-auto px-4 pb-4 pt-3 sm:px-6">
                {activeGallery.project.images.map((image, imageIndex) => (
                  <button key={image.src} type="button" onClick={() => setActiveGallery({ ...activeGallery, index: imageIndex })} aria-label={`Show ${image.label}`} aria-pressed={activeGallery.index === imageIndex} className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition sm:h-16 sm:w-24 ${activeGallery.index === imageIndex ? "border-violet-400 opacity-100" : "border-transparent opacity-55 hover:opacity-100"}`}>
                    <Image src={image.src} alt="" fill sizes="96px" className="object-cover object-top" />
                  </button>
                ))}
              </div>
              <div className="flex items-center justify-between border-t border-white/10 px-4 py-3 sm:px-6"><span className="text-[10px] text-slate-500">Use ← → to navigate · Esc to close</span><a href={activeGallery.project.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-300 transition hover:text-white">Open live app <ArrowUpRight className="h-3.5 w-3.5" /></a></div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
