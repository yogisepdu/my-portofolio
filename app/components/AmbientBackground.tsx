"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";

import { useEffect } from "react";

const particles = [
  {
    left: "8%",
    top: "18%",
    delay: 0,
    duration: 7,
  },
  {
    left: "18%",
    top: "74%",
    delay: 1.2,
    duration: 9,
  },
  {
    left: "32%",
    top: "38%",
    delay: 0.7,
    duration: 8,
  },
  {
    left: "47%",
    top: "86%",
    delay: 2,
    duration: 10,
  },
  {
    left: "62%",
    top: "24%",
    delay: 1.5,
    duration: 8.5,
  },
  {
    left: "76%",
    top: "65%",
    delay: 0.4,
    duration: 7.5,
  },
  {
    left: "90%",
    top: "34%",
    delay: 2.3,
    duration: 9.5,
  },
  {
    left: "95%",
    top: "82%",
    delay: 1,
    duration: 8,
  },
];

export default function AmbientBackground() {
  const pointerX = useMotionValue(-500);
  const pointerY = useMotionValue(-500);

  const x = useSpring(pointerX, {
    stiffness: 90,
    damping: 24,
    mass: 0.4,
  });

  const y = useSpring(pointerY, {
    stiffness: 90,
    damping: 24,
    mass: 0.4,
  });

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      pointerX.set(event.clientX - 220);

      pointerY.set(event.clientY - 220);
    };

    window.addEventListener("pointermove", onPointerMove, {
      passive: true,
    });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [pointerX, pointerY]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <motion.div
        style={{
          x,
          y,
        }}
        className="absolute h-[440px] w-[440px] rounded-full bg-violet-500/[0.07] blur-[90px]"
      />

      <motion.div
        animate={{
          x: [0, 90, 25, 0],
          y: [0, -35, 70, 0],
          scale: [1, 1.18, 0.94, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -left-48 top-[22%] h-96 w-96 rounded-full bg-cyan-400/[0.08] blur-[100px]"
      />

      <motion.div
        animate={{
          x: [0, -80, -20, 0],
          y: [0, 60, -35, 0],
          scale: [1, 0.92, 1.15, 1],
        }}
        transition={{
          duration: 21,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -right-40 top-[55%] h-[430px] w-[430px] rounded-full bg-pink-500/[0.08] blur-[110px]"
      />

      {particles.map((particle) => (
        <motion.span
          key={particle.left + particle.top}
          style={{
            left: particle.left,
            top: particle.top,
          }}
          animate={{
            y: [0, -26, 0],
            opacity: [0.15, 0.8, 0.15],
            scale: [0.7, 1.45, 0.7],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute h-1 w-1 rounded-full bg-violet-500/40 dark:bg-violet-300/35"
        />
      ))}
    </div>
  );
}
