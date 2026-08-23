"use client";

import { AnimatePresence, motion } from "framer-motion";

import { ArrowUpRight, Github, Play, Plus } from "lucide-react";

import Image from "next/image";

import { useState } from "react";

import Reveal from "./Reveal";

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

export default function Work() {
  const [showAll, setShowAll] = useState(false);

  const visibleProjects = showAll ? projects : projects.slice(0, 6);

  return (
    <section id="project" className="relative">
      <div className="section-shell">
        <Reveal className=" flex flex-col justify-between gap-5 md:flex-row md:items-end ">
          <div>
            <span className="eyebrow">Selected work</span>

            <h2 className="section-title">
              Projects built to{" "}
              <span className="gradient-text">solve real problems.</span>
            </h2>
          </div>

          <p className=" max-w-md text-sm leading-7 text-slate-500 md:text-right dark:text-slate-400 ">
            A selection of applications, APIs, educational tools, and
            experiments developed across different technologies.
          </p>
        </Reveal>

        <motion.div
          layout
          className=" mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3 "
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <motion.article
                layout
                key={project.title}
                initial={{
                  opacity: 0,
                  y: 35,
                  scale: 0.96,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  y: 20,
                  scale: 0.96,
                }}
                viewport={{
                  once: true,
                  amount: 0.12,
                }}
                transition={{
                  duration: 0.6,
                  delay: index < 6 ? (index % 3) * 0.08 : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className=" glass-card group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] "
              >
                <div className=" relative m-2 mb-0 aspect-[16/10] overflow-hidden rounded-[1.35rem] bg-slate-200 dark:bg-slate-800 ">
                  <Image
                    src={project.img}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className=" absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent opacity-70 transition group-hover:opacity-90 " />

                  <span className=" absolute left-4 top-4 rounded-full border border-white/15 bg-slate-950/45 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-lg ">
                    Project {String(index + 1).padStart(2, "0")}
                  </span>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={"Open " + project.title}
                    className=" absolute bottom-4 right-4 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-white text-slate-950 opacity-0 shadow-xl transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100 "
                  >
                    <ArrowUpRight className="h-5 w-5" />
                  </a>
                </div>

                <div className=" flex flex-1 flex-col p-6 ">
                  <div className=" mb-4 flex flex-wrap gap-2 ">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className=" rounded-full bg-violet-500/[0.08] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-violet-700 dark:text-violet-300 "
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className=" text-xl font-extrabold leading-tight tracking-tight ">
                    {project.title}
                  </h3>

                  <p className=" mt-3 flex-1 text-sm leading-6 text-slate-500 dark:text-slate-400 ">
                    {project.description}
                  </p>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className=" mt-6 inline-flex w-fit items-center gap-2 text-sm font-extrabold text-slate-800 transition hover:text-violet-600 dark:text-white dark:hover:text-violet-300 "
                  >
                    {project.video ? (
                      <Play className="h-4 w-4" />
                    ) : (
                      <Github className="h-4 w-4" />
                    )}

                    {project.video ? "Watch demo" : "View repository"}
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal delay={0.1} className="mt-12 text-center">
          <button
            type="button"
            onClick={() => {
              setShowAll((current) => !current);
            }}
            className=" group inline-flex items-center gap-3 rounded-full border border-black/10 bg-white/60 px-6 py-3.5 text-sm font-extrabold shadow-sm backdrop-blur-xl transition hover:-translate-y-1 hover:border-violet-500/30 hover:shadow-xl dark:border-white/10 dark:bg-white/5 "
          >
            <Plus
              className={` h-4 w-4 transition duration-300 ${showAll ? "rotate-45" : ""} `}
            />

            {showAll ? "Show fewer projects" : "See all projects"}
          </button>
        </Reveal>
      </div>
    </section>
  );
}
