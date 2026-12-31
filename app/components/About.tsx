import {
  ArrowUpRight,
  ClipboardCheck,
  GraduationCap,
  Laptop,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";
import Reveal from "./Reveal";

const highlights = [
  { icon: Laptop, number: "01", title: "Digital development", description: "Web applications, dashboards, APIs, and responsive user experiences." },
  { icon: ClipboardCheck, number: "02", title: "Operational excellence", description: "Administration, reporting, verification, and structured document control." },
  { icon: ShieldCheck, number: "03", title: "Safety & compliance", description: "Workplace safety awareness, procedure compliance, and disciplined execution." },
];

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24">
      <div className="section-shell">
        <div className="mb-12 flex flex-col gap-4 border-b border-[var(--border)] pb-7 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <span className="eyebrow">A little about me</span>
            <h2 className="section-title mt-3 max-w-3xl">
              A practical mindset. <span className="gradient-text">A digital-first approach.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-xs text-sm leading-7 text-slate-500 dark:text-slate-400 sm:text-right">
              Bridging technology, people, and everyday operational needs.
            </p>
          </Reveal>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <Reveal direction="right" className="relative mx-auto w-full max-w-[390px]">
            <div className="absolute -left-5 -top-5 h-32 w-32 rounded-full bg-violet-500/15 blur-3xl" />
            <div className="absolute -bottom-5 -right-5 h-36 w-36 rounded-full bg-cyan-400/10 blur-3xl" />
            <div className="glass-card relative rounded-[2rem] p-2.5">
              <div className="relative aspect-[4/4.7] overflow-hidden rounded-[1.55rem] bg-slate-200 dark:bg-slate-800">
                <Image src="/profile.jpg" alt="Yogi Sepdu Dehiya" fill sizes="(max-width: 1024px) 90vw, 390px" className="object-cover object-center transition duration-700 hover:scale-[1.035]" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/15 bg-slate-950/50 p-4 text-white backdrop-blur-xl">
                  <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/65"><MapPin className="h-3.5 w-3.5 text-violet-300" /> Merangin, Jambi</div>
                  <p className="mt-2 text-sm font-bold">Building useful things with technology.</p>
                </div>
              </div>
            </div>
            <div className="glass-card absolute -right-3 top-8 hidden rounded-2xl px-4 py-3 sm:block">
              <p className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-slate-400">Education</p>
              <p className="mt-1 text-sm font-extrabold">GPA 3.80 / 4.00</p>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="text-base leading-8 text-slate-600 dark:text-slate-300">
                I am a Diploma III Informatics Engineering graduate from Politeknik Kampar with a 3.80 GPA. My experience brings together technology, administration, document control, user support, and disciplined operational work.
              </p>
              <p className="mt-5 text-base leading-8 text-slate-600 dark:text-slate-300">
                I have managed more than 50 financing files, built academic dashboards used by 500+ students, improved frontend performance by up to 45%, and earned credentials in web programming, advanced Excel, and General OHS.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-8">
              <div className="flex items-center gap-4 rounded-2xl border border-violet-500/15 bg-violet-500/[0.07] p-4 sm:p-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-500 text-white shadow-lg shadow-violet-500/20"><GraduationCap className="h-6 w-6" /></span>
                <div className="min-w-0">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-violet-600 dark:text-violet-300">Academic background</p>
                  <p className="mt-1 text-sm font-extrabold sm:text-base">D3 Informatics Engineering · GPA 3.80/4.00</p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Top graduate · SDM Palm Oil Scholarship recipient</p>
                </div>
                <ArrowUpRight className="ml-auto hidden h-5 w-5 text-violet-500 sm:block" />
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 0.08}>
                <article className="premium-panel group h-full rounded-[1.6rem] p-5 transition duration-300 hover:-translate-y-1.5 hover:border-violet-500/30">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-600 dark:text-violet-300"><Icon className="h-5 w-5 transition duration-300 group-hover:scale-110" /></span>
                    <span className="text-xs font-black tracking-[0.16em] text-slate-300 dark:text-white/20">{item.number}</span>
                  </div>
                  <h3 className="mt-5 text-base font-extrabold tracking-tight">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{item.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
