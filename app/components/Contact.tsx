"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Clock3, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";
import Reveal from "./Reveal";

const contactItems = [
  { icon: Mail, label: "Email", value: "yogisepdu@gmail.com", href: "mailto:yogisepdu@gmail.com", detail: "Best for detailed enquiries" },
  { icon: MessageCircle, label: "WhatsApp", value: "+62 822 5299 2668", href: "https://wa.me/6282252992668", detail: "For a quick conversation" },
  { icon: MapPin, label: "Location", value: "Merangin, Jambi · Indonesia", detail: "Based in Indonesia" },
];

const fieldClass = "w-full rounded-2xl border border-black/[0.09] bg-white/75 px-4 py-3.5 text-sm text-slate-900 outline-none transition duration-200 placeholder:text-slate-400 hover:border-violet-500/25 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:border-white/10 dark:bg-slate-950/40 dark:text-white dark:placeholder:text-slate-500";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    const subject = encodeURIComponent(`Portfolio opportunity from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    setSubmitted(true);
    window.location.href = `mailto:yogisepdu@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section-transition relative scroll-mt-24 pb-8">
      <div className="section-shell">
        <div className="premium-panel relative overflow-hidden rounded-[2.25rem] p-6 sm:p-10 lg:p-14">
          <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-violet-500/20 blur-[90px]" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-cyan-500/10 blur-[100px]" />
          <div className="relative grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
            <Reveal direction="right">
              <span className="eyebrow">Let&apos;s connect</span>
              <h2 className="section-title !text-[clamp(2rem,5vw,3.35rem)]">Have an idea? Let&apos;s make it <span className="gradient-text">happen.</span></h2>
              <p className="section-copy">I am open to opportunities in web development, IT support, administration, document control, and K3-oriented operations where technology can improve work.</p>

              <div className="mt-8 space-y-2">
                {contactItems.map((item) => {
                  const Icon = item.icon;
                  const content = <><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-600 transition group-hover:bg-violet-500 group-hover:text-white dark:text-violet-300"><Icon className="h-5 w-5" /></span><span className="min-w-0 flex-1"><span className="block text-[10px] font-extrabold uppercase tracking-[0.15em] text-slate-400">{item.label}</span><span className="mt-1 block break-words text-sm font-bold">{item.value}</span><span className="mt-1 block text-[11px] text-slate-500 dark:text-slate-400">{item.detail}</span></span>{item.href && <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-500" />}</>;
                  return item.href ? <a key={item.label} href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel={item.href.startsWith("http") ? "noreferrer" : undefined} className="group flex items-center gap-3 rounded-2xl border border-transparent p-3 transition hover:border-violet-500/15 hover:bg-violet-500/[0.045]">{content}</a> : <div key={item.label} className="flex items-center gap-3 rounded-2xl p-3">{content}</div>;
                })}
              </div>

              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/15 bg-emerald-500/[0.06] px-3 py-2 text-[11px] font-bold text-emerald-700 dark:text-emerald-300"><span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" /></span> Open to meaningful opportunities</div>
            </Reveal>

            <Reveal direction="left" delay={0.12}>
              <form onSubmit={handleSubmit} className="rounded-[1.7rem] border border-black/[0.07] bg-white/65 p-5 shadow-xl shadow-slate-900/[0.035] backdrop-blur-xl sm:p-7 dark:border-white/[0.08] dark:bg-white/[0.035]">
                <div className="mb-7 flex items-start justify-between gap-4"><div><p className="text-[10px] font-black uppercase tracking-[0.2em] text-violet-600 dark:text-violet-300">Send a message</p><h3 className="mt-2 text-xl font-extrabold tracking-tight">Tell me what you have in mind.</h3><p className="mt-1 text-xs leading-6 text-slate-500 dark:text-slate-400">Fill in the details and your email application will prepare the message.</p></div><span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-600 sm:flex dark:text-violet-300"><Send className="h-5 w-5" /></span></div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block"><span className="mb-2 block text-[10px] font-extrabold uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">Your name</span><input name="name" type="text" required autoComplete="name" placeholder="Enter your name" className={fieldClass} /></label>
                  <label className="block"><span className="mb-2 block text-[10px] font-extrabold uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">Email address</span><input name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={fieldClass} /></label>
                </div>
                <label className="mt-5 block"><span className="mb-2 block text-[10px] font-extrabold uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">Your message</span><textarea name="message" rows={6} required placeholder="Tell me a little about your idea, project, or opportunity..." className={`${fieldClass} resize-y`} /></label>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <motion.button type="submit" whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-extrabold text-white shadow-xl shadow-violet-500/15 transition hover:shadow-violet-500/25 dark:bg-white dark:text-slate-950">Prepare email <Send className="h-4 w-4" /></motion.button>
                  {submitted && <span role="status" className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-300"><CheckCircle2 className="h-4 w-4" /> Opening your default email application…</span>}
                </div>
                <p className="mt-5 flex items-center gap-2 border-t border-black/[0.06] pt-4 text-[11px] text-slate-400 dark:border-white/[0.07]"><Clock3 className="h-3.5 w-3.5" /> The form uses your device&apos;s default email application.</p>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
