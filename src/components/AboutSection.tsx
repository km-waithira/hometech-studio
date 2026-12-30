"use client";

import { useRef, useState } from "react";
import {
  motion,
  MotionConfig,
  MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const disciplines = [
  {
    title: "Architecture",
    detail: "From concept to structure",
    description: "Thoughtful architectural solutions that balance creativity, functionality and timeless design.",
  },
  {
    title: "Interior Design",
    detail: "Spaces with personality",
    description: "Beautifully considered interiors shaped around the people who experience them every day.",
  },
  {
    title: "Construction",
    detail: "Built with intention",
    description: "Turning carefully developed ideas into tangible spaces through precision and attention to detail.",
  },
];

const principles = [
  ["Purpose before appearance.", "Good design begins with understanding how people live, work and interact with their surroundings."],
  ["Details make the difference.", "From the overall structure to the smallest finishing touches, details give a project its identity."],
  ["Built to mean something.", "We create spaces with lasting relevance, thoughtful functionality and a sense of character."],
];

const statement = "We don't just think about how a space looks. We think about how it works, feels and lives.";

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B67859]";

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const reduce = useReducedMotion();
  const opacity = useTransform(progress, range, [0.15, 1]);
  return <motion.span style={{ opacity: reduce ? 1 : opacity }}>{children} </motion.span>;
}

/** The sentence lights up word by word as the reader scrolls. */
function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = statement.split(" ");

  return (
    <p ref={ref} className="mx-auto max-w-5xl px-6 py-28 text-3xl font-light leading-snug tracking-tight sm:text-5xl lg:py-40 lg:text-6xl">
      {words.map((word, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {word}
        </Word>
      ))}
    </p>
  );
}

/** One house, three stages: drawn, furnished, built. */
function Drawing({ stage }: { stage: number }) {
  const draw = { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: 1.2 } };

  return (
    <svg viewBox="0 0 400 320" className="w-full" fill="none" stroke="#C78665" strokeWidth="1.5" aria-hidden="true">
      <path d="M20 280H380" stroke="#ffffff40" />
      <motion.path
        d="M70 280V140L200 60L330 140V280"
        animate={{ fill: stage === 2 ? "rgba(182,120,89,0.28)" : "rgba(182,120,89,0)" }}
        transition={{ duration: 0.8 }}
      />
      <g key={stage}>
        {stage === 0 && (
          <>
            {/* dimension and construction lines */}
            <motion.path {...draw} d="M70 302H330M70 294V310M330 294V310M42 60V280M34 60H50M34 280H50" />
            <path d="M200 40V280M50 140H350" strokeDasharray="4 6" stroke="#ffffff40" />
          </>
        )}
        {stage === 1 && (
          <>
            {/* pendant lamp, sofa, shelf, plant */}
            <motion.path {...draw} d="M200 60V150M180 170Q200 135 220 170Z" />
            <motion.path {...draw} d="M105 280V245H125V225H215V245H235V280M125 245H215" />
            <motion.path {...draw} d="M250 190H305M258 190V172H268V190M285 280L278 250H308L301 280M293 250V218M293 232L278 220M293 225L308 210" />
          </>
        )}
        {stage === 2 && (
          <>
            {/* roof, windows, door */}
            <motion.path {...draw} d="M52 151L200 60L348 151" strokeWidth="5" />
            <motion.path {...draw} d="M100 170H160V220H100ZM130 170V220M240 170H300V220H240ZM270 170V220M178 280V210H222V280M212 248H214" />
          </>
        )}
      </g>
    </svg>
  );
}

export default function AboutSection() {
  const [stage, setStage] = useState(0);

  return (
    <MotionConfig reducedMotion="user">
      <section id="about" className="scroll-mt-20 overflow-hidden bg-[#F8F6F3] text-[#221D1A]">
        {/* Introduction */}
        <div className="mx-auto max-w-[1440px] px-6 pt-28 sm:px-10 lg:px-20 lg:pt-40">
          <h2 className="text-[clamp(3.3rem,10vw,9.5rem)] font-medium leading-[0.9] tracking-[-0.065em]">
            Spaces <span className="font-serif font-normal italic text-[#B67859]">with purpose.</span>
            <br />
            Built to last.
          </h2>
          <div className="mt-14 grid gap-6 border-t border-[#221D1A]/15 pt-8 md:grid-cols-2 md:gap-16">
            <p className="max-w-md text-xl leading-relaxed">
              We are Hometech Studio, a design and construction studio passionate about shaping spaces that bring ideas to life.
            </p>
            <p className="max-w-md leading-8 text-[#221D1A]/70 md:justify-self-end">
              We bring design thinking, thoughtful planning and attention to detail together to create environments that feel considered, functional and enduring.
            </p>
          </div>
        </div>

        <Statement />

        {/* Disciplines */}
        <div className="bg-[#221D1A] px-6 py-24 text-[#F8F6F3] sm:px-10 lg:px-20 lg:py-32">
          <div className="mx-auto max-w-[1280px]">
            <h3 className="mb-14 text-4xl font-medium tracking-[-0.045em] sm:text-6xl">One vision, three disciplines.</h3>
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
              <div className="border-t border-white/15">
                {disciplines.map((item, i) => (
                  <button
                    key={item.title}
                    type="button"
                    aria-pressed={stage === i}
                    onClick={() => setStage(i)}
                    onMouseEnter={() => setStage(i)}
                    onFocus={() => setStage(i)}
                    className={`relative block w-full border-b border-white/15 py-8 pl-6 text-left transition-opacity duration-300 ${stage === i ? "opacity-100" : "opacity-60"} ${focus}`}
                  >
                    {stage === i && <motion.span layoutId="about-marker" className="absolute inset-y-0 left-0 w-[3px] bg-[#C78665]" />}
                    <span className="block text-3xl tracking-tight">{item.title}</span>
                    <span className="mt-2 block text-sm text-[#C78665]">{item.detail}</span>
                    <span className="mt-3 block max-w-md text-sm leading-7 text-white/70">{item.description}</span>
                  </button>
                ))}
              </div>
              <div className="border border-white/10 bg-[linear-gradient(#ffffff08_1px,transparent_1px),linear-gradient(90deg,#ffffff08_1px,transparent_1px)] bg-[size:28px_28px] p-6 lg:p-10">
                <Drawing stage={stage} />
              </div>
            </div>
          </div>
        </div>

        {/* Philosophy */}
        <div className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:px-20 lg:py-32">
          <h3 className="mb-12 text-4xl font-medium tracking-[-0.045em] sm:text-6xl">What guides us</h3>
          {principles.map(([title, description]) => (
            <div key={title} className="group grid gap-4 border-t border-[#221D1A]/15 py-10 md:grid-cols-[1.3fr_0.7fr] md:items-center">
              <h4 className="text-2xl tracking-tight transition-all duration-500 group-hover:translate-x-3 group-hover:text-[#B67859] sm:text-4xl">
                {title}
              </h4>
              <p className="max-w-sm leading-7 text-[#221D1A]/70">{description}</p>
            </div>
          ))}
        </div>

        {/* Closing */}
        <div className="bg-[#B67859] px-6 py-20 text-[#221D1A] sm:px-10 lg:px-20 lg:py-28">
          <div className="mx-auto flex max-w-[1280px] flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <h3 className="max-w-3xl text-4xl font-medium leading-[1.08] tracking-[-0.05em] sm:text-6xl">
              Every great space starts with an idea. Let’s give yours a place to grow.
            </h3>
            <a href="#contact" className={`group inline-flex w-fit shrink-0 items-center gap-4 bg-[#221D1A] px-8 py-5 font-medium text-white transition-colors hover:bg-white hover:text-[#221D1A] ${focus}`}>
              Start a conversation
              <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}