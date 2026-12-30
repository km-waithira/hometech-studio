"use client";

import { motion } from "framer-motion";
import FounderCard from "./FounderCard";
import Reveal from "./Reveal";

const founders = [
  {
    name: "Kelvin",
    role: "Co-Founder",
    image: "/images/2.png",
    quote: "The road to success is always under construction.",
    skills: ["Civil", "Planning", "Leadership"],
  },

  {
    name: "Mathu",
    role: "Co-Founder",
    image: "/images/3.jpeg",
    quote:
      "The best rooms have something to say about the people who live in them.",
    skills: ["Interior Design", "Innovation", "Materials"],
  },

  {
    name: "Waithira",
    role: "Co-Founder",
    image: "/images/4.png",
    quote:
      "The strength of a structure depends on the strength of its elements and the way they are joined together.",
    skills: ["Execution", "Quality", "Management"],
  },
];

export default function FoundersSection() {
  return (
    <Reveal>
      <section className="relative py-32 bg-[#F8F6F3] overflow-hidden">
        {/* Background Watermark */}

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
          <h1 className="text-[220px] font-black tracking-[18px] text-black/[0.025]">
            FOUNDERS
          </h1>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          {/* Heading */}

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center uppercase tracking-[6px] text-[#B67859] text-sm">
            Meet The Founders
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.8 }}
            className="mt-5 text-center text-5xl md:text-7xl font-semibold leading-tight text-[#1D1D1D]">
            The Visionaries
            <br />
            Behind Hometech
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="max-w-3xl mx-auto mt-8 text-center text-lg leading-8 text-gray-600">
            Every remarkable project begins with a shared vision. Together, our
            founders bring creativity, technical expertise and years of
            practical experience to craft spaces that are elegant, functional
            and timeless.
          </motion.p>

          {/* Cards */}

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10 mt-20">
            {founders.map((founder, index) => (
              <motion.div
                key={founder.name}
                initial={{
                  opacity: 0,
                  y: 50,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.15,
                  duration: 0.7,
                }}>
                <FounderCard
                  image={founder.image}
                  name={founder.name}
                  role={founder.role}
                  quote={founder.quote}
                  skills={founder.skills}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Reveal>
  );
}
