import {
  ClipboardCheck,
  GraduationCap,
  Laptop,
  MapPin,
  ShieldCheck,
} from "lucide-react";

import Image from "next/image";
import Reveal from "./Reveal";

const highlights = [
  {
    icon: Laptop,
    title: "Digital capability",
    description:
      "Web development, IT support, dashboards, APIs, and process digitalisation.",
  },
  {
    icon: ClipboardCheck,
    title: "Operational precision",
    description:
      "Structured administration, reporting, verification, and document control.",
  },
  {
    icon: ShieldCheck,
    title: "Safety awareness",
    description:
      "General OHS knowledge, procedure compliance, and disciplined implementation.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative">
      <div className="section-shell grid items-center gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
        <Reveal direction="right" className="relative mx-auto w-full max-w-md">
          <div className="absolute -left-6 -top-6 h-28 w-28 rounded-3xl bg-violet-500/15 blur-2xl" />

          <div className="glass-card relative overflow-hidden rounded-[2rem] p-3">
            <div className="relative aspect-[4/4.6] overflow-hidden rounded-[1.5rem]">
              <Image
                src="/profile.jpg"
                alt="Yogi Sepdu Dehiya"
                fill
                sizes="(max-width: 1024px) 90vw, 390px"
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />
            </div>

            <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/15 bg-slate-950/55 p-4 text-white backdrop-blur-xl">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white/65">
                <MapPin className="h-4 w-4 text-pink-400" />
                Merangin, Jambi
              </div>

              <p className="mt-2 font-bold">
                Open to meaningful professional opportunities.
              </p>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="eyebrow">About me</span>

            <h2 className="section-title">
              Technology with{" "}
              <span className="gradient-text">operational discipline.</span>
            </h2>

            <p className="section-copy">
              I am a Diploma III Informatics Engineering graduate from
              Politeknik Kampar with a 3.80 GPA. My experience brings together
              technology, administration, document control, user support, and
              disciplined operational work.
            </p>

            <p className="section-copy !mt-4">
              I have managed more than 50 financing files, built academic
              dashboards used by 500+ students, improved frontend performance by
              up to 45%, and earned credentials in web programming, advanced
              Excel, and General OHS.
            </p>
          </Reveal>

          <Reveal
            delay={0.12}
            className="mt-8 flex items-center gap-4 rounded-2xl border border-violet-500/15 bg-violet-500/[0.07] p-4"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-500 text-white shadow-lg shadow-violet-500/20">
              <GraduationCap className="h-6 w-6" />
            </span>

            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-violet-600 dark:text-violet-300">
                Education
              </p>

              <p className="mt-1 font-bold">
                D3 Informatics Engineering · GPA 3.80/4.00
              </p>

              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Top graduate · SDM Palm Oil Scholarship recipient
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.title} delay={0.12 + index * 0.08}>
                  <div className="group h-full rounded-2xl border border-black/[0.07] bg-white/45 p-4 transition duration-300 hover:-translate-y-1 hover:border-violet-500/25 hover:bg-white/80 dark:border-white/[0.08] dark:bg-white/[0.03] dark:hover:bg-white/[0.06]">
                    <Icon className="h-5 w-5 text-violet-600 transition group-hover:scale-110 dark:text-violet-300" />

                    <h3 className="mt-3 text-sm font-extrabold">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
