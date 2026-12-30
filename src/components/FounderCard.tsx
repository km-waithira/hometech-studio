"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface FounderCardProps {
  image: string;
  name: string;
  role: string;
  quote: string;
  skills: string[];
}

export default function FounderCard({
  image,
  name,
  role,
  quote,
  skills,
}: FounderCardProps) {
  return (
    <motion.div
      whileHover={{ y: -12 }}
      transition={{ duration: 0.35 }}
      className="group h-full">
      <div
        className="
        h-full
        overflow-hidden
        rounded-[28px]
        bg-white
        border
        border-[#E7DDD7]
        shadow-[0_20px_60px_rgba(0,0,0,0.08)]
        transition-all
        duration-500
        group-hover:border-[#B67859]
        group-hover:shadow-[0_30px_70px_rgba(182,120,89,0.18)]
      ">
        {/* IMAGE */}

        <div className="relative aspect-[4/5] overflow-hidden bg-[#eee8e3]">
          <Image
            src={image}
            alt={name}
            fill
            sizes="(max-width:768px)100vw,400px"
            // className="object-cover transition duration-700 group-hover:scale-105"
            className="
              object-cover
              object-[center_20%]
              transition-transform
              duration-700
              group-hover:scale-105
            "
          />

          {/* Overlay */}

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

          {/* Name on image */}

          <div className="absolute bottom-6 left-6">
            <h3 className="text-white text-3xl font-semibold">{name}</h3>

            <p className="uppercase tracking-[0.35em] text-xs text-white/80 mt-2">
              {role}
            </p>
          </div>
        </div>

        {/* CONTENT */}

        <div className="p-8">
          {/* Quote */}

          <p className="italic text-gray-700 text-lg leading-8">"{quote}"</p>

          {/* Divider */}

          <div className="w-12 h-[2px] bg-[#B67859] my-6" />

          {/* Skills */}

          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="
                rounded-full
                bg-[#F5EFEA]
                px-4
                py-2
                text-sm
                text-[#7a4b33]
              ">
                {skill}
              </span>
            ))}
          </div>

          {/* Learn More */}

        <button
            className="
            mt-8
            flex
            items-center
            gap-2
            text-[#B67859]
            font-medium
            group/button
          ">
            Learn More
            <span className="transition-transform duration-300 group-hover/button:translate-x-2">
              →
            </span>
          </button> 
        </div>
      </div>
    </motion.div>
  );
}
