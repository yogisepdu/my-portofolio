"use client";

import { motion } from "framer-motion";

import {
  ClipboardCheck,
  Headphones,
  PanelsTopLeft,
  ShieldCheck,
} from "lucide-react";

import Image from "next/image";
import Reveal from "./Reveal";

const technologies = [
  {
    title: "React",
    icon: "/icons/react.svg",
  },
  {
    title: "Next.js",
    icon: "/icons/nextjs.svg",
  },
  {
    title: "Tailwind CSS",
    icon: "/icons/tailwind.svg",
  },
  {
    title: "Laravel",
    icon: "/icons/laravel.svg",
  },
  {
    title: "CodeIgniter",
    icon: "/icons/codeigniter.svg",
  },
  {
    title: "JavaScript",
    icon: "/icons/javascript.svg",
  },
  {
    title: "REST API",
    icon: "/icons/api.svg",
  },
  {
    title: "SQL",
    icon: "/icons/sql.svg",
  },
  {
    title: "Python",
    icon: "/icons/python.svg",
  },
  {
    title: "Git",
    icon: "/icons/git.svg",
  },
];

const services = [
  {
    number: "01",
    icon: PanelsTopLeft,
    title: "Web & information systems",
    description:
      "Responsive Laravel and JavaScript applications, dashboards, APIs, and practical digital workflows.",
  },
  {
    number: "02",
    icon: Headphones,
    title: "IT support",
    description:
      "Responsive user support, software troubleshooting, workstation assistance, and process digitalisation.",
  },
  {
    number: "03",
    icon: ClipboardCheck,
    title: "Administration & document control",
    description:
      "Document verification, organised archiving, data recaps, routine reporting, and controlled records.",
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "K3 & SOP support",
    description:
      "General OHS administration, inspection support, findings documentation, and procedure compliance.",
  },
];

export default function Services() {
  return (
    <section id="services" className="section-transition relative scroll-mt-24 overflow-hidden">
      <div className="section-shell">
        <Reveal className="mx-auto text-center">
          <span className="eyebrow">What I can contribute</span>

          <h2 className="section-title mx-auto">
            Tools are important.{" "}
            <span className="gradient-text">Connected capabilities</span>{" "}
            that move work forward.
          </h2>

          <p className="section-copy mx-auto">
            I combine technical execution, accurate administration, user
            support, and safety awareness to improve both digital products and
            daily operations.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <Reveal key={service.title} delay={index * 0.09}>
                <motion.article
                  whileHover={{
                    y: -8,
                  }}
                  transition={{
                    duration: 0.25,
                  }}
                  className="premium-panel group relative h-full overflow-hidden rounded-3xl p-7"
                >
                  <div className="absolute right-5 top-3 text-6xl font-black text-slate-900/[0.035] dark:text-white/[0.035]">
                    {service.number}
                  </div>

                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-400 text-white shadow-lg shadow-violet-500/20 transition group-hover:rotate-6 group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </span>

                  <h3 className="mt-6 text-xl font-extrabold tracking-tight">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400">
                    {service.description}
                  </p>
                </motion.article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.15} className="mt-12">
          <div className="marquee-container py-3" aria-label="Technologies and tools">
            <div className="marquee-track gap-4 pr-4">
              {[...technologies, ...technologies].map((technology, index) => (
                <motion.div
                  key={technology.title + "-" + index}
                  whileHover={{
                    y: -6,
                    scale: 1.02,
                  }}
                  className="premium-panel flex h-28 w-36 shrink-0 flex-col items-center justify-center rounded-2xl px-4"
                >
                  <Image
                    src={technology.icon}
                    alt=""
                    width={38}
                    height={38}
                    className="h-9 w-9 object-contain"
                  />

                  <span className="mt-3 text-xs font-extrabold">
                    {technology.title}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
