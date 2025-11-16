"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Contact() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <section id="contact" className="py-24 max-w-4xl mx-auto px-4">
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center text-lg text-gray-700 dark:text-gray-300"
      >
        Connect with me
      </motion.h2>

      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="text-center text-3xl font-bold mb-12 text-black dark:text-white"
      >
        Get in touch
      </motion.h1>

      <motion.form
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="space-y-6"
      >
        <input
          type="text"
          placeholder="Enter your name"
          className="
            w-full p-3 rounded-lg 
            bg-white/40 dark:bg-gray-800/40 
            backdrop-blur-lg
            border border-gray-300/40 dark:border-gray-700/40
            text-black dark:text-white outline-none
          "
        />

        <input
          type="email"
          placeholder="Enter your email"
          className="
            w-full p-3 rounded-lg 
            bg-white/40 dark:bg-gray-800/40 
            backdrop-blur-lg
            border border-gray-300/40 dark:border-gray-700/40
            text-black dark:text-white outline-none
          "
        />

        <textarea
          rows={5}
          placeholder="Enter your message"
          className="
            w-full p-3 rounded-lg 
            bg-white/40 dark:bg-gray-800/40 
            backdrop-blur-lg
            border border-gray-300/40 dark:border-gray-700/40
            text-black dark:text-white outline-none
          "
        />

        <motion.button
          whileHover={{ scale: 1.05 }}
          className="
            px-6 py-3 rounded-full 
            bg-black text-white 
            dark:bg-white dark:text-black
            shadow-sm hover:shadow-md transition
          "
        >
          Submit now →
        </motion.button>
      </motion.form>
    </section>
  );
}
