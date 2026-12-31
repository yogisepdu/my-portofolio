"use client";

import { AnimatePresence, motion } from "framer-motion";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const name = "YOGI SEPDU".split("");

const cx = (className: string) => {
  return className.replace(/\s+/g, " ").trim();
};

export default function PageLoader() {
  const [loading, setLoading] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => {
      document.body.style.overflow = "";
      setLoading(false);
    }, 1050);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [prefersReducedMotion]);

  const closeLoader = () => {
    document.body.style.overflow = "";
    setLoading(false);
  };

  return (
    <AnimatePresence mode="wait">
      {loading && !prefersReducedMotion && (
        <motion.div
          key="portfolio-intro"
          role="status"
          aria-label="Loading portfolio"
          className={cx(
            ` fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#070912] text-white `,
          )}
          initial={{
            opacity: 1,
          }}
          exit={{
            clipPath: "inset(0 0 100% 0)",
          }}
          transition={{
            duration: 0.85,
            ease: [0.76, 0, 0.24, 1],
          }}
        >
          <motion.div
            aria-hidden="true"
            className={cx(
              ` absolute left-[12%] top-[16%] h-56 w-56 rounded-full bg-violet-600/30 blur-[90px] `,
            )}
            animate={{
              x: [0, 90, 0],
              y: [0, 35, 0],
              scale: [1, 1.25, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <motion.div
            aria-hidden="true"
            className={cx(
              ` absolute bottom-[8%] right-[10%] h-64 w-64 rounded-full bg-pink-500/25 blur-[100px] `,
            )}
            animate={{
              x: [0, -70, 0],
              y: [0, -40, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <div
            className={cx(
              ` relative z-10 flex w-full max-w-xl flex-col items-center px-6 text-center `,
            )}
          >
            <motion.div
              className={cx(
                ` relative mb-8 flex h-20 w-20 items-center justify-center rounded-3xl border border-white/15 bg-white/5 text-3xl font-black shadow-2xl shadow-violet-500/20 backdrop-blur-xl `,
              )}
              initial={{
                opacity: 0,
                scale: 0.6,
                rotate: -14,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                rotate: 0,
              }}
              transition={{
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <span className="gradient-text">YS</span>

              <motion.span
                aria-hidden="true"
                className={cx(
                  ` absolute inset-[-8px] rounded-[1.8rem] border border-violet-400/30 `,
                )}
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            </motion.div>

            <div
              className={cx(
                ` flex flex-wrap justify-center gap-[0.18em] text-2xl font-black tracking-[0.18em] sm:text-4xl `,
              )}
            >
              {name.map((letter, index) => (
                <motion.span
                  key={`${letter}-${index}`}
                  initial={{
                    opacity: 0,
                    y: 24,
                    filter: "blur(8px)",
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                  }}
                  transition={{
                    delay: 0.28 + index * 0.055,
                    duration: 0.48,
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            <motion.p
              className={cx(
                ` mt-4 text-xs font-semibold uppercase tracking-[0.34em] text-white/45 `,
              )}
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                delay: 0.95,
                duration: 0.6,
              }}
            >
              Technology · Operations · Safety
            </motion.p>

            <div
              className={cx(
                ` mt-10 h-[2px] w-full max-w-xs overflow-hidden rounded-full bg-white/10 `,
              )}
            >
              <motion.div
                className={cx(
                  ` h-full origin-left bg-gradient-to-r from-violet-500 via-pink-500 to-cyan-400 `,
                )}
                initial={{
                  scaleX: 0,
                }}
                animate={{
                  scaleX: 1,
                }}
                transition={{
                  duration: 1.75,
                  delay: 0.25,
                  ease: "easeInOut",
                }}
              />
            </div>

            <button
              type="button"
              onClick={closeLoader}
              className={cx(
                ` mt-6 text-xs font-medium tracking-widest text-white/40 transition hover:text-white focus-visible:text-white `,
              )}
            >
              SKIP INTRO
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
