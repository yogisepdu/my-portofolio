"use client";

import { motion } from "framer-motion";
import { Braces, Database, GitBranch, Layers3, MonitorCog, Workflow } from "lucide-react";
import Reveal from "./Reveal";

const groups = [
  {
    icon: MonitorCog,
    title: "Frontend development",
    description: "Building responsive interfaces with a focus on usability and visual consistency.",
    items: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "HTML & CSS"],
  },
  {
    icon: Database,
    title: "Backend & data",
    description: "Developing application logic, structured data, and integrations between systems.",
    items: ["Laravel", "CodeIgniter", "REST API", "MySQL", "SQL", "Python"],
  },
  {
    icon: Workflow,
    title: "Tools & workflow",
    description: "Maintaining an organised development workflow from implementation to delivery.",
    items: ["Git", "GitHub", "VS Code", "API Integration", "Debugging", "Responsive Design"],
  },
];

const principles = [
  { icon: Braces, title: "Clean implementation", text: "Readable, maintainable code and reusable components." },
  { icon: Layers3, title: "Product thinking", text: "Solutions shaped around real workflows and user needs." },
  { icon: GitBranch, title: "Continuous improvement", text: "Iterative development, testing, and refinement." },
];

export default function Skills() {
  return (
    <section id="skills" className="section-transition relative scroll-mt-24">
      <div className="section-shell">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Technical toolkit</span>
          <h2 className="section-title mx-auto">A versatile stack for <span className="gradient-text">building useful things.</span></h2>
          <p className="section-copy mx-auto">A practical mix of frontend, backend, database, and development tools used to turn ideas and operational needs into working digital products.</p>
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {groups.map((group, index) => {
            const Icon = group.icon;
            return (
              <Reveal key={group.title} delay={index * 0.08}>
                <motion.article whileHover={{ y: -6 }} transition={{ duration: 0.25 }} className="premium-panel group h-full rounded-[1.7rem] p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/15 to-cyan-400/15 text-violet-600 ring-1 ring-violet-500/10 dark:text-violet-300"><Icon className="h-5 w-5" /></span>
                    <span className="text-xs font-black tracking-[0.18em] text-slate-300 dark:text-white/20">0{index + 1}</span>
                  </div>
                  <h3 className="mt-6 text-lg font-extrabold tracking-tight">{group.title}</h3>
                  <p className="mt-2 min-h-[3.5rem] text-sm leading-7 text-slate-500 dark:text-slate-400">{group.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => <span key={item} className="skill-chip">{item}</span>)}
                  </div>
                </motion.article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.12} className="mt-5">
          <div className="premium-panel rounded-[1.7rem] p-6 sm:p-8">
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div><span className="eyebrow">How I work</span><h3 className="mt-3 text-xl font-extrabold tracking-tight">Beyond the tools</h3></div>
              <p className="max-w-lg text-sm leading-6 text-slate-500 dark:text-slate-400">Good outcomes come from thoughtful decisions, clear communication, and consistent execution.</p>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {principles.map((principle) => {
                const Icon = principle.icon;
                return <div key={principle.title} className="flex gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900/[0.04] text-violet-600 dark:bg-white/[0.06] dark:text-violet-300"><Icon className="h-4 w-4" /></span><div><h4 className="text-sm font-extrabold">{principle.title}</h4><p className="mt-1 text-xs leading-6 text-slate-500 dark:text-slate-400">{principle.text}</p></div></div>;
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
