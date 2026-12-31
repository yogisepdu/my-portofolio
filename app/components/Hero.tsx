"use client";

import { motion } from "framer-motion";

import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Mail,
  Sparkles,
} from "lucide-react";

import Image from "next/image";

const reveal = {
  hidden: {
    opacity: 0,
    y: 28,
  },

  visible: (delay: number) => ({
    opacity: 1,
    y: 0,

    transition: {
      delay,
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[92svh] items-center overflow-hidden px-4 pb-24 pt-32 sm:px-6 lg:min-h-screen lg:pt-28"
    >
      <div aria-hidden="true" className=" soft-glow -left-40 top-20 " />

      <div
        aria-hidden="true"
        className=" soft-glow -right-36 bottom-12 !bg-[radial-gradient(circle,rgba(255,79,154,0.17),transparent_66%)] "
      />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
        <div className=" relative z-10 text-center lg:text-left ">
          <motion.div
            variants={reveal}
            initial="hidden"
            animate="visible"
            custom={2.35}
            className=" mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-emerald-700 dark:text-emerald-300 "
          >
            <span className=" relative flex h-2 w-2 ">
              <span className=" absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 " />

              <span className=" relative inline-flex h-2 w-2 rounded-full bg-emerald-500 " />
            </span>
            Open to collaboration
          </motion.div>

          <motion.p
            variants={reveal}
            initial="hidden"
            animate="visible"
            custom={2.45}
            className=" mb-4 text-sm font-extrabold uppercase tracking-[0.25em] text-violet-600 dark:text-violet-300 "
          >
            Hello, I&apos;m Yogi Sepdu Dehiya
          </motion.p>

          <motion.h1
            variants={reveal}
            initial="hidden"
            animate="visible"
            custom={2.55}
            className="max-w-3xl text-balance text-5xl font-black leading-[0.98] tracking-[-0.06em] sm:text-6xl lg:text-[5.15rem]"
          >
            I turn ideas into{" "}
            <span className="gradient-text"> useful digital products.</span>
          </motion.h1>

          <motion.p
            variants={reveal}
            initial="hidden"
            animate="visible"
            custom={2.65}
            className=" mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg lg:mx-0 dark:text-slate-300 "
          >
            I build responsive web applications and practical digital systems, combining thoughtful interfaces with dependable backend solutions using Laravel, JavaScript, React, and Next.js.
          </motion.p>

          <motion.div
            variants={reveal}
            initial="hidden"
            animate="visible"
            custom={2.75}
            className=" mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start "
          >
            <a
              href="#project"
              className=" group inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-violet-500/15 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-violet-500/25 dark:bg-white dark:text-slate-950 "
            >
              Explore my work
              <ArrowUpRight className=" h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 " />
            </a>

            <a
              href="https://drive.google.com/file/d/1dw-XsU70qcRiUKt39wN8Dh_MTlQJkRwA/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className=" group inline-flex items-center justify-center gap-2 rounded-full border border-black/10 bg-white/60 px-6 py-3.5 text-sm font-bold text-slate-800 backdrop-blur-xl transition hover:-translate-y-1 hover:border-violet-500/30 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10 "
            >
              <Download className=" h-4 w-4 transition-transform group-hover:translate-y-0.5 " />
              View resume
            </a>
          </motion.div>

          <motion.div
            variants={reveal}
            initial="hidden"
            animate="visible"
            custom={2.85}
            className=" mt-8 flex items-center justify-center gap-5 text-sm text-slate-500 lg:justify-start dark:text-slate-400 "
          >
            <a
              href="mailto:yogisepdu@gmail.com"
              className=" flex items-center gap-2 transition hover:text-violet-600 dark:hover:text-violet-300 "
            >
              <Mail className="h-4 w-4" />
              yogisepdu@gmail.com
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.82,
            rotate: 4,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            rotate: 0,
          }}
          transition={{
            delay: 2.55,
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative mx-auto w-full max-w-[440px] lg:mr-4"
        >
          <div className="absolute inset-8 rounded-[3rem] bg-gradient-to-br from-violet-500/25 via-fuchsia-500/15 to-cyan-400/25 blur-3xl" />

          <motion.div
            aria-hidden="true"
            className="absolute inset-[-13px] rounded-[3rem] border border-dashed border-violet-500/25"
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 26,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          <div className="glass-card relative overflow-hidden rounded-[2.4rem] p-2.5 shadow-[0_35px_100px_rgba(50,35,120,0.18)]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.95rem] bg-slate-200 dark:bg-slate-800">
              <Image
                src="/profil.jpg"
                alt="Yogi Sepdu Dehiya"
                fill
                priority
                sizes="(max-width: 1024px) 80vw, 420px"
                className=" object-cover object-top transition duration-700 hover:scale-[1.03] "
              />

              <div className=" absolute inset-0 bg-gradient-to-t from-[#080b18]/70 via-transparent to-transparent " />

              <div className=" absolute inset-x-0 bottom-0 p-6 text-white ">
                <p className=" text-xs font-bold uppercase tracking-[0.2em] text-white/60 ">
                  Based in Indonesia
                </p>

                <p className=" mt-2 text-xl font-bold ">
                  Web Developer & Digital Builder
                </p>
              </div>
            </div>
          </div>

          <motion.div
            className=" glass-card absolute -left-8 top-16 hidden items-center gap-3 rounded-2xl px-4 py-3 sm:flex "
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <span className=" flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600 dark:text-violet-300 ">
              <Sparkles className="h-4 w-4" />
            </span>

            <div>
              <p className=" text-[10px] font-bold uppercase tracking-widest text-slate-400 ">
                Focus
              </p>

              <p className="text-sm font-bold">Useful UI/UX</p>
            </div>
          </motion.div>

          <motion.div
            className=" glass-card absolute -right-5 bottom-20 hidden rounded-2xl px-5 py-3 sm:block "
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <p className=" text-[10px] font-bold uppercase tracking-widest text-slate-400 ">
              Core stack
            </p>

            <p className="mt-1 text-sm font-bold">Laravel · Next.js</p>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        className=" absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-slate-400 md:flex "
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
          y: [0, 7, 0],
        }}
        transition={{
          opacity: {
            delay: 3.1,
          },

          y: {
            duration: 2,
            repeat: Infinity,
          },
        }}
      >
        Scroll
        <ArrowDown className="h-4 w-4" />
      </motion.a>
    </section>
  );
}
