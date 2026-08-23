"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 24,
    mass: 0.25,
  });

  return (
    <motion.div
      aria-hidden="true"
      className=" fixed inset-x-0 top-0 z-[80] h-[3px] origin-left bg-gradient-to-r from-violet-500 via-pink-500 to-cyan-400 "
      style={{ scaleX }}
    />
  );
}
