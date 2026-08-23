"use client";

import { motion } from "framer-motion";

import { CheckCircle2, Mail, MapPin, MessageCircle, Send } from "lucide-react";

import { useState } from "react";

import type { FormEvent } from "react";

import Reveal from "./Reveal";

const contactItems = [
  {
    icon: Mail,
    label: "Email",
    value: "yogisepdu@gmail.com",
    href: "mailto:yogisepdu@gmail.com",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+62 822 5299 2668",
    href: "https://wa.me/6282252992668",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Merangin, Jambi · Indonesia",
  },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    const name = String(form.get("name") ?? "");

    const email = String(form.get("email") ?? "");

    const message = String(form.get("message") ?? "");

    const subject = encodeURIComponent("Portfolio opportunity from " + name);

    const body = encodeURIComponent(
      "Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message,
    );

    setSubmitted(true);

    window.location.href =
      "mailto:yogisepdu@gmail.com?subject=" + subject + "&body=" + body;
  };

  return (
    <section id="contact" className="relative pb-8">
      <div className="section-shell">
        <div className=" glass-card relative overflow-hidden rounded-[2.25rem] p-6 sm:p-10 lg:p-14 ">
          <div
            aria-hidden="true"
            className=" absolute -right-32 -top-32 h-80 w-80 rounded-full bg-violet-500/20 blur-[90px] "
          />

          <div
            aria-hidden="true"
            className=" absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-pink-500/15 blur-[100px] "
          />

          <div className=" relative grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 ">
            <Reveal direction="right">
              <span className="eyebrow">Let&apos;s connect</span>

              <h2 className=" section-title !text-[clamp(2rem,5vw,3.35rem)] ">
                Have an idea? Let&apos;s make it{" "}
                <span className="gradient-text">real.</span>
              </h2>

              <p className="section-copy">
                I am open to opportunities in web development, IT support,
                administration, document control, and K3-oriented operations
                where technology can improve work.
              </p>

              <div className="mt-8 space-y-3">
                {contactItems.map((item, index) => {
                  const Icon = item.icon;

                  const content = (
                    <>
                      <span className=" flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-600 dark:text-violet-300 ">
                        <Icon className="h-5 w-5" />
                      </span>

                      <span>
                        <span className=" block text-[10px] font-extrabold uppercase tracking-[0.15em] text-slate-400 ">
                          {item.label}
                        </span>

                        <span className=" mt-1 block text-sm font-bold ">
                          {item.value}
                        </span>
                      </span>
                    </>
                  );

                  if (item.href) {
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target={
                          item.href.startsWith("http") ? "_blank" : undefined
                        }
                        rel={
                          item.href.startsWith("http")
                            ? "noreferrer"
                            : undefined
                        }
                        className=" flex items-center gap-3 rounded-2xl border border-transparent p-2 transition hover:border-violet-500/15 hover:bg-violet-500/[0.05] "
                      >
                        {content}
                      </a>
                    );
                  }

                  return (
                    <div
                      key={item.label}
                      className=" flex items-center gap-3 rounded-2xl p-2 "
                      style={{
                        transitionDelay: String(index * 50) + "ms",
                      }}
                    >
                      {content}
                    </div>
                  );
                })}
              </div>
            </Reveal>

            <Reveal direction="left" delay={0.12}>
              <form
                onSubmit={handleSubmit}
                className=" rounded-3xl border border-black/[0.07] bg-white/55 p-5 shadow-xl shadow-slate-900/[0.03] backdrop-blur-xl sm:p-7 dark:border-white/[0.08] dark:bg-white/[0.035] "
              >
                <div className=" grid gap-5 sm:grid-cols-2 ">
                  <label className="block">
                    <span className=" mb-2 block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 ">
                      Your name
                    </span>

                    <input
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Enter your name"
                      className=" w-full rounded-2xl border border-black/10 bg-white/70 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:border-white/10 dark:bg-slate-950/40 "
                    />
                  </label>

                  <label className="block">
                    <span className=" mb-2 block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 ">
                      Email address
                    </span>

                    <input
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      className=" w-full rounded-2xl border border-black/10 bg-white/70 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:border-white/10 dark:bg-slate-950/40 "
                    />
                  </label>
                </div>

                <label className="mt-5 block">
                  <span className=" mb-2 block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 ">
                    Your message
                  </span>

                  <textarea
                    name="message"
                    rows={6}
                    required
                    placeholder="Tell me a little about your idea..."
                    className=" w-full resize-none rounded-2xl border border-black/10 bg-white/70 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:border-white/10 dark:bg-slate-950/40 "
                  />
                </label>

                <div className=" mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between ">
                  <motion.button
                    type="submit"
                    whileHover={{
                      y: -3,
                    }}
                    whileTap={{
                      scale: 0.98,
                    }}
                    className=" inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-extrabold text-white shadow-xl shadow-violet-500/15 dark:bg-white dark:text-slate-950 "
                  >
                    Send message
                    <Send className="h-4 w-4" />
                  </motion.button>

                  {submitted && (
                    <span className=" flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-300 ">
                      <CheckCircle2 className="h-4 w-4" />
                      Your email app is opening
                    </span>
                  )}
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
