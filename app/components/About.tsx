"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 max-w-5xl mx-auto px-4">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center text-lg text-gray-700 dark:text-gray-300"
      >
        Introduction
      </motion.h2>

      <motion.h1
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        viewport={{ once: true }}
        className="text-center text-3xl font-bold mb-12 text-black dark:text-white"
      >
        About me
      </motion.h1>

      <div className="grid md:grid-cols-2 gap-5 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center items-center"
        >
          <Image
            src="./profile.jpg"
            alt="About"
            width={300}
            height={300}
            className="rounded-xl shadow-lg shadow-black/10 dark:shadow-white/5"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-gray-600 dark:text-gray-300 leading-relaxed text-justify"
        >
          I am a Front-End Developer with a strong foundation in modern web
          technologies, specializing in building responsive and user-focused
          interfaces using React and Next.js. With experience in developing
          dashboards, optimizing UI performance, and implementing clean and
          maintainable code, I consistently deliver interfaces that are fast,
          intuitive, and accessible across all devices.
          <span className="block mt-4">
            My background in JavaScript, HTML, CSS, and UI/UX principles
            supports my ability to translate design concepts into functional,
            high-quality web experiences. I am committed to continuous learning
            and staying updated with the latest front-end trends to create
            impactful and scalable web applications.
          </span>
        </motion.p>
      </div>
    </section>
  );
}
