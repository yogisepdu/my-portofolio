"use client";

import { motion, useAnimation, Variant } from "framer-motion";
import Image from "next/image";
import { useEffect, useState, MouseEvent } from "react";
import { RepeatType, Easing } from "framer-motion";

interface Particle {
  id: number;
  x: number;
  y: number;
  delay: number;
  scale: number;
}

export default function Hero() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const aurora = useAnimation();
  const pulse = useAnimation();
  const orbit = useAnimation();
  const wave = useAnimation();
  const spark = useAnimation();
  const [hovering, setHovering] = useState(false);

  // CLIENT-ONLY PARTICLES
  useEffect(() => {
    const p: Particle[] = [];
    for (let i = 0; i < 18; i++) {
      p.push({
        id: i,
        x: (Math.random() - 0.5) * 130,
        y: (Math.random() - 0.5) * 130,
        delay: Math.random() * 1.5,
        scale: 0.4 + Math.random(),
      });
    }
    setParticles(p);
  }, []);

  // FIX: FORCE INITIAL STATE AFTER MOUNT
  useEffect(() => {
    if (particles.length > 0) {
      aurora.start("initial");
      pulse.start("initial");
      orbit.start("initial");
      wave.start("initial");
      spark.start("initial");
      setPos({ x: 60, y: 20 }); // safe centered start to avoid stuck
    }
  }, [particles]);

  // VARIANTS (no className mutation)
  const auroraVariants = {
    initial: { opacity: 0, x: "-15%" },
    animate: {
      opacity: 0.9,
      x: "15%",
      transition: {
        duration: 7,
        repeat: Infinity,
        repeatType: "mirror" as RepeatType,
      },
    },
  };

  const pulseVariants = {
    initial: { scale: 0.7, opacity: 0 },
    animate: {
      scale: 1.5,
      opacity: 0.7,
      transition: {
        duration: 3,
        repeat: Infinity,
        repeatType: "mirror" as RepeatType,
      },
    },
  };

  const orbitVariants = {
    initial: { rotate: 0, opacity: 0 },
    animate: {
      rotate: 360,
      opacity: 0.6,
      transition: {
        duration: 10,
        repeat: Infinity,
        ease: "linear" as Easing,
      },
    },
  };

  const waveVariants = {
    initial: { opacity: 0, x: "-20%" },
    animate: {
      opacity: 0.9,
      x: "20%",
      transition: {
        duration: 8,
        repeat: Infinity,
        repeatType: "mirror" as RepeatType,
      },
    },
  };

  const sparkleVariants = {
    initial: { opacity: 0, scale: 0 },
  };

  const startHover = () => {
    setHovering(true);
    aurora.start("animate");
    pulse.start("animate");
    orbit.start("animate");
    wave.start("animate");
    spark.start("animate");
  };

  const stopHover = () => {
    setHovering(false);
    aurora.start("initial");
    pulse.start("initial");
    orbit.start("initial");
    wave.start("initial");
    spark.start("initial");
  };

  const handleMove = (e: MouseEvent<HTMLSpanElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center items-center text-center px-4"
    >
      <div className="mb-6 w-[150px] h-[150px] rounded-full overflow-hidden shadow-lg z-10">
        <Image
          src="./profil.jpg"
          width={150}
          height={150}
          alt="Profile"
          className="object-cover w-full h-full rounded-full"
        />
      </div>

      <h1 className="text-4xl md:text-6xl font-bold mb-4 z-10">
        Hi, I'm{" "}
        <span
          className="relative inline-block cursor-pointer text-blue-600 dark:text-blue-400"
          onMouseEnter={startHover}
          onMouseLeave={stopHover}
          onMouseMove={handleMove}
        >
          Yogi Sepdu Dehiya
          {/* 🔥 ALL BACKGROUND EFFECTS */}
          <div className="absolute inset-0 -z-10 pointer-events-none">
            {/* Aurora */}
            <motion.div
              className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 blur-[70px] opacity-0"
              variants={auroraVariants}
              animate={aurora}
            />

            {/* Glow Pulse */}
            <motion.div
              className="absolute inset-0 rounded-full bg-blue-400/40 blur-[100px] opacity-0"
              variants={pulseVariants}
              animate={pulse}
            />

            {/* Orbit */}
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-blue-300/40 blur-sm opacity-0"
              variants={orbitVariants}
              animate={orbit}
            />

            {/* Liquid Wave */}
            <motion.div
              className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_top,rgba(0,150,255,0.35),transparent)] blur-[90px] opacity-0"
              variants={waveVariants}
              animate={wave}
            />

            {/* Sparkles follow cursor */}
            {particles.map((p) => (
              <motion.div
                key={p.id}
                initial="initial"
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0.3, p.scale, 0.3],
                  x: [0, p.x, 0],
                  y: [0, p.y, 0],
                  transition: {
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "easeInOut" as Easing,
                    delay: p.delay,
                  },
                }}
                className="absolute w-3 h-3 rounded-full bg-white/80 dark:bg-pink-200/80 blur-[3px]"
                style={{
                  left: pos.x,
                  top: pos.y,
                  transform: `translate(${p.x}px, ${p.y}px)`,
                }}
              />
            ))}

            {/* Cursor Glow */}
            <motion.div
              className="absolute inset-0 -z-10 pointer-events-none"
              animate={
                hovering ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }
              }
              transition={{ duration: 0.35, ease: "easeOut" }}
            ></motion.div>
          </div>
        </span>
      </h1>

      <p className="text-lg md:text-xl opacity-80 max-w-xl m-2 z-10">
        Fresh graduate in Informatics Engineering with experience in web
        development, skilled in Laravel, JavaScript, UI/UX, and leadership.
      </p>

      <div className="flex gap-4 mt-4 z-10">
        <a
          href="#contact"
          className="relative px-6 py-3 rounded-full border overflow-hidden group bg-black text-white dark:bg-white dark:text-black dark:border-white border-black transition-all duration-300 hover:scale-[1.04]"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-pink-500/40 via-purple-500/30 to-blue-500/40 opacity-0 group-hover:opacity-100 blur-xl transition duration-500" />
          <span
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-all duration-700"
            style={{
              maskImage:
                "linear-gradient(90deg, transparent, white, transparent)",
            }}
          />
          <span className="relative z-10 font-medium">Contact Me</span>
        </a>

        <a
          href="https://drive.google.com/file/d/1KfxGTagkCt2RgN0rYmEi1ARQqfX5QW8v/view?usp=sharing"
          download
          target="_blank"
          className="relative px-6 py-3 rounded-full border overflow-hidden group border-gray-700 dark:border-gray-300 text-gray-800 dark:text-gray-200 transition-all duration-300 hover:scale-[1.04]"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-blue-400/30 via-purple-300/30 to-pink-300/30 opacity-0 group-hover:opacity-100 blur-xl transition duration-500" />
          <span
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-all duration-700"
            style={{
              maskImage:
                "linear-gradient(90deg, transparent, white, transparent)",
            }}
          />
          <span className="relative z-10 font-medium">My Resume</span>
        </a>
      </div>
    </section>
  );
}
