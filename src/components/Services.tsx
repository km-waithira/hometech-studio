'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
} from 'framer-motion'

const photo = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=80`

const SERVICES = [
  {
    title: 'Residential Buildings',
    image: photo('1600585154526-990dced4db0d'),
    description:
      'Elegant homes designed with premium materials, modern architecture and meticulous attention to every detail.',
  },
  {
    title: 'Commercial Construction',
    image: photo('1486406146926-c627a92ad1ab'),
    description:
      'Office spaces, retail buildings and commercial projects engineered for performance and sophistication.',
  },
  {
    title: 'Civil Engineering',
    image: photo('1504307651254-35680f356dfd'),
    description:
      'Strong structural solutions backed by technical expertise, precision planning and reliable execution.',
  },
  {
    title: 'Interior Design',
    image: photo('1505693416388-ac5ce068fe85'),
    description:
      'Luxury interiors that blend aesthetics, comfort and functionality to create extraordinary living spaces.',
  },
]

type Service = (typeof SERVICES)[number]

/** New photo rises into place from the ground up, like a wall being built. */
function Photo({ service, sizes }: { service: Service; sizes: string }) {
  return (
    <AnimatePresence initial={false}>
      <motion.div
        key={service.title}
        initial={{ clipPath: 'inset(100% 0% 0% 0%)', zIndex: 1 }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)', zIndex: 1 }}
        exit={{ opacity: 0.99, zIndex: 0 }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-0"
      >
        <Image src={service.image} alt={service.title} fill unoptimized sizes={sizes} className="object-cover" />
      </motion.div>
    </AnimatePresence>
  )
}

function useMedia(query: string) {
  const [matches, setMatches] = useState(false)
  useEffect(() => {
    const list = window.matchMedia(query)
    const update = () => setMatches(list.matches)
    update()
    list.addEventListener('change', update)
    return () => list.removeEventListener('change', update)
  }, [query])
  return matches
}

export default function Services() {
  const [active, setActive] = useState(0)
  const trackRef = useRef<HTMLDivElement>(null)
  const isDesktop = useMedia('(min-width: 1024px)')
  // Pin only where everything fits on screen and motion is welcome
  const pinned = useMedia(
    '(min-width: 1024px) and (min-height: 720px) and (prefers-reduced-motion: no-preference)'
  )
  const fill = useMotionValue(0) // progress through the current service
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] })

  const sync = (progress: number) => {
    if (!pinned) return fill.set(1)
    const position = progress * SERVICES.length
    const index = Math.min(SERVICES.length - 1, Math.floor(position))
    setActive(index)
    fill.set(Math.min(1, position - index))
  }
  useMotionValueEvent(scrollYProgress, 'change', sync)
  useEffect(() => sync(scrollYProgress.get()), [pinned])

  // While pinned, a click scrolls to that service so scroll and selection agree
  const select = (i: number) => {
    const track = trackRef.current
    if (!pinned || !track) return setActive(i)
    const top = track.getBoundingClientRect().top + window.scrollY
    const distance = track.offsetHeight - window.innerHeight
    window.scrollTo({ top: top + ((i + 0.5) / SERVICES.length) * distance, behavior: 'smooth' })
  }

  return (
    <MotionConfig reducedMotion="user">
      <section id="services" className="scroll-mt-20 bg-[#f6f4f0] px-5 py-24 text-[#232321] md:px-8 md:py-32">
        <div className="mx-auto max-w-7xl">
          <header className="mb-14 grid gap-6 md:mb-20 md:grid-cols-2 md:items-end">
            <h2 className="text-5xl font-light leading-[0.95] tracking-tight md:text-7xl">
              What we design and build
            </h2>
            <p className="max-w-md leading-relaxed text-[#6b675f] md:justify-self-end">
              From luxury residences to commercial developments, we combine architecture,
              engineering and craftsmanship to deliver timeless spaces.
            </p>
          </header>

          <div ref={trackRef} style={pinned ? { height: `${100 + SERVICES.length * 60}vh` } : undefined}>
          <div className={pinned ? 'sticky top-0 flex h-screen items-center pb-6 pt-24' : ''}>
          <div className={`grid w-full gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16 ${pinned ? 'h-full max-h-[680px]' : ''}`}>
            <ul className="border-t border-[#232321]/15">
              {SERVICES.map((service, i) => {
                // Phones and tablets show every service, so nothing needs a tap
                const open = !isDesktop || active === i
                return (
                  <li key={service.title} className="relative border-b border-[#232321]/15">
                    {isDesktop && open && (
                      <motion.span style={{ scaleX: fill }} className="absolute -top-px left-0 h-[2px] w-full origin-left bg-[#9a6a3a]" />
                    )}
                    <h3>
                      <button
                        type="button"
                        id={`service-button-${i}`}
                        aria-expanded={open}
                        aria-controls={`service-panel-${i}`}
                        onClick={() => select(i)}
                        disabled={!isDesktop}
                        className="group flex w-full items-center justify-between gap-4 py-5 text-left xl:py-7 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#9a6a3a]"
                      >
                        <span
                          className={`text-2xl transition-all duration-300 md:text-4xl ${
                            open ? 'text-[#232321]' : 'text-[#77736c] group-hover:translate-x-2 group-hover:text-[#232321]'
                          }`}
                        >
                          {service.title}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`lg:block hidden text-3xl font-extralight text-[#9a6a3a] transition-transform duration-300 ${open ? 'rotate-45' : ''}`}
                        >
                          +
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          id={`service-panel-${i}`}
                          role="region"
                          aria-labelledby={`service-button-${i}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-md leading-8 text-[#6b675f]">{service.description}</p>
                          <div className="relative mt-6 aspect-[4/3] overflow-hidden lg:hidden">
                            <Image src={service.image} alt={service.title} fill unoptimized sizes="100vw" className="object-cover" />
                          </div>
                          <Link
                            href="/#contact"
                            className="my-5 inline-block bg-[#232321] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#9a6a3a]"
                          >
                            Discuss your project
                          </Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                )
              })}
            </ul>

            {/* Large showcase, with an offset drawing-style frame */}
            <div className={`relative hidden lg:block ${pinned ? 'min-h-0' : 'min-h-[600px]'}`}>
              <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 border border-[#9a6a3a]/50" />
              <div className="relative h-full overflow-hidden">
                <Photo service={SERVICES[active]} sizes="55vw" />
              </div>
            </div>
          </div>
          </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}