
import Image from "next/image";
import Navbar from "@/components/Navbar";
import HeroAnimation from "@/components/HeroAnimation";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[750px] flex items-center justify-center overflow-hidden">
      {/* BACKGROUND IMAGE */}
      <Image
        src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
        alt="Hero"
        fill
        priority
        unoptimized
        sizes="100vw"
        className="object-cover scale-110 animate-[slowZoom_12s_ease-in-out_forwards]"
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/60 z-[1]" />

      {/* GLOW */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/50 z-[2]" />

      {/* NAVBAR */}
      <Navbar />

      {/* HERO CONTENT */}
      <div className="relative z-10 text-center text-white max-w-6xl px-6">
        <HeroAnimation delay={0.2}>
          <p className="uppercase tracking-[6px] text-xs sm:text-sm mb-6 text-[#d6a27d]">
            Crafting Luxury Spaces
          </p>
        </HeroAnimation>

        <HeroAnimation delay={0.5}>
          <h1
            className="
              text-4xl
              sm:text-5xl
              md:text-6xl
              lg:text-8xl
              font-bold
              leading-[1.05]
              tracking-[-2px]
              mb-8
            "
          >
            We Build Your
            <span className="text-[#d6a27d]"> Vision </span>
            Into Reality
          </h1>
        </HeroAnimation>

        <HeroAnimation delay={0.8}>
          <p
            className="
              text-base
              sm:text-lg
              md:text-xl
              text-gray-200
              max-w-3xl
              mx-auto
              leading-relaxed
              mb-10
            "
          >
            From luxury homes to commercial projects — we deliver world-class
            architecture, construction, and interior experiences.
          </p>
        </HeroAnimation>

        <HeroAnimation delay={1.1}>
          <div
            className="
              flex
              flex-col
              sm:flex-row
              justify-center
              gap-4
              sm:gap-6
            "
          >
            <a
              href="#projects"
              className="
                bg-[#c78665]
                hover:bg-[#ad6f51]
                transition-all
                duration-300
                px-8
                py-4
                rounded-full
                font-medium
                shadow-xl
              "
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="
                border
                border-white/70
                backdrop-blur-sm
                hover:bg-white
                hover:text-black
                transition-all
                duration-300
                px-8
                py-4
                rounded-full
                font-medium
              "
            >
              Get In Touch
            </a>
          </div>
        </HeroAnimation>
      </div>
    </section>
  );
}
