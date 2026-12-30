"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function LuxuryLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-[#111111]"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: 0.9,
              ease: [0.76, 0, 0.24, 1],
            },
          }}
        >
          <div className="relative flex items-center justify-center">

            {/* OUTER GOLD RING */}

            <svg
              width="300"
              height="300"
              viewBox="0 0 280 280"
              className="absolute"
            >
              <motion.circle
                cx="140"
                cy="140"
                r="108"
                fill="transparent"
                stroke="#B67859"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="679"
                strokeDashoffset="679"
                animate={{
                  strokeDashoffset: 0,
                  rotate: 360,
                }}
                transition={{
                  strokeDashoffset: {
                    duration: 1.8,
                    ease: "easeInOut",
                  },
                  rotate: {
                    duration: 12,
                    repeat: Infinity,
                    ease: "linear",
                  },
                }}
                style={{
                  transformOrigin: "140px 140px",
                }}
              />
            </svg>

            {/* INNER SOFT RING */}

            <svg
              width="250"
              height="250"
              viewBox="0 0 230 230"
              className="absolute"
            >
              <motion.circle
                cx="115"
                cy="115"
                r="84"
                fill="transparent"
                stroke="rgba(255,255,255,0.15)"
                strokeWidth="1"
                strokeDasharray="528"
                strokeDashoffset="528"
                animate={{
                  strokeDashoffset: 0,
                  rotate: -360,
                }}
                transition={{
                  strokeDashoffset: {
                    duration: 1.5,
                    ease: "easeOut",
                  },
                  rotate: {
                    duration: 18,
                    repeat: Infinity,
                    ease: "linear",
                  },
                }}
                style={{
                  transformOrigin: "115px 115px",
                }}
              />
            </svg>

            {/* LOGO */}

            <motion.div
              initial={{
                opacity: 0,
                y: 12,
                scale: 0.95,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              transition={{
                delay: 0.6,
                duration: 0.9,
                ease: [0.25, 1, 0.5, 1],
              }}
              className="text-center"
            >
              <h1
                className="font-logo text-[40px] text-white leading-none"
                // style={{ fontFamily: "var(--font-logo)" }}
              >
                Hometech
              </h1>

              <p className="mt-2 text-[10px] uppercase tracking-[0.65em] text-[#B67859]">
                STUDIO
              </p>
            </motion.div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}