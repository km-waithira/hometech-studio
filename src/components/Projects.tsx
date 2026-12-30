'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, MotionConfig, useScroll } from 'framer-motion'
import { HiArrowLeft, HiArrowRight, HiX } from 'react-icons/hi'

const photo = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=80`

// DEMO DATA: invented projects. Replace with real work before going live.
const PROJECTS = [
  { title: 'Cedar Ridge Villa', type: 'Residential', year: 2026, size: '620 m²', duration: '14 months', image: '1600596542815-ffad4c1539a9', summary: 'A five-bedroom family home with deep overhangs, a garden court and floor-to-ceiling glazing.' },
  { title: 'Meridian Office Tower', type: 'Commercial', year: 2025, size: '11,400 m²', duration: '28 months', image: '1486406146926-c627a92ad1ab', summary: 'Twelve floors of flexible workspace behind a glass facade designed to reduce heat gain.' },
  { title: 'The Courtyard House', type: 'Residential', year: 2025, size: '410 m²', duration: '11 months', image: '1512917774080-9991f1c4c750', summary: 'Living spaces wrapped around a sheltered pool court for privacy and natural airflow.' },
  { title: 'Northgate Structural Works', type: 'Civil', year: 2024, size: '3,200 m²', duration: '18 months', image: '1541888946425-d81bb19240f5', summary: 'Foundations, reinforced concrete frame and drainage for a mixed-use development.' },
  { title: 'Atrium Workspace', type: 'Interiors', year: 2026, size: '950 m²', duration: '5 months', image: '1497366216548-37526070297c', summary: 'An open, daylight-led office fit-out with acoustic meeting rooms and warm timber.' },
  { title: 'Linen & Oak Residence', type: 'Interiors', year: 2024, size: '280 m²', duration: '4 months', image: '1600607687939-ce8a6c25118c', summary: 'A calm interior renovation built around natural materials and custom joinery.' },
]

type Project = (typeof PROJECTS)[number]

const FILTERS = ['All', ...Array.from(new Set(PROJECTS.map((p) => p.type)))]

const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d3a676]'

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState<Project | null>(null)
  const [edges, setEdges] = useState({ start: true, end: false })
  const railRef = useRef<HTMLUListElement>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const { scrollXProgress } = useScroll({ container: railRef })

  const shown = PROJECTS.filter((p) => filter === 'All' || p.type === filter)

  const checkEdges = () => {
    const el = railRef.current
    if (!el) return
    setEdges({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    })
  }

  useEffect(() => {
    railRef.current?.scrollTo({ left: 0 })
    const timer = setTimeout(checkEdges, 500) // after cards finish rearranging
    window.addEventListener('resize', checkEdges)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('resize', checkEdges)
    }
  }, [filter])

  useEffect(() => {
    if (!selected) return
    dialogRef.current?.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [selected])

  const move = (direction: number) => {
    const el = railRef.current
    el?.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <MotionConfig reducedMotion="user">
      <section id="projects"  className="scroll-mt-16 overflow-hidden bg-[#232321] py-10 md:py-12 text-[#f6f4f0]">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h2 className="text-3xl font-light tracking-tight md:text-5xl">Selected projects</h2>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
              {FILTERS.map((name) => (
                <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)} className={`relative px-5 py-2 text-sm ${focus}`}>
                  {filter === name && <motion.span layoutId="filter-pill" className="absolute inset-0 bg-[#f6f4f0]" />}
                  <span className={`relative ${filter === name ? 'text-[#232321]' : 'text-[#b9b4aa]'}`}>{name}</span>
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <button type="button" aria-label="Previous projects" disabled={edges.start} onClick={() => move(-1)} className={`border border-white/25 p-3 transition hover:border-[#d3a676] disabled:opacity-30 ${focus}`}>
                <HiArrowLeft />
              </button>
              <button type="button" aria-label="Next projects" disabled={edges.end} onClick={() => move(1)} className={`border border-white/25 p-3 transition hover:border-[#d3a676] disabled:opacity-30 ${focus}`}>
                <HiArrowRight />
              </button>
            </div>
          </div>

          <ul ref={railRef} onScroll={checkEdges} className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none]">
            <AnimatePresence mode="popLayout" initial={false}>
              {shown.map((project) => (
                <motion.li
                  layout
                  key={project.title}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="w-[82%] shrink-0 snap-start sm:w-[55%] lg:w-[38%]"
                >
                  <button type="button" onClick={() => setSelected(project)} className={`group block w-full text-left ${focus}`}>
                    <span className="relative block aspect-[5/3] overflow-hidden bg-white/5">
                      <Image src={photo(project.image)} alt={project.title} fill unoptimized className="object-cover transition duration-700 group-hover:scale-105" />
                      <span className="absolute inset-x-0 bottom-0 translate-y-full bg-[#9a6a3a] p-4 text-sm transition duration-500 group-hover:translate-y-0 group-focus-visible:translate-y-0">
                        View project
                      </span>
                    </span>
                    <span className="mt-4 block text-2xl">{project.title}</span>
                    <span className="mt-1 block text-sm text-[#b9b4aa]">{project.type}, {project.year}</span>
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          <div aria-hidden="true" className="mt-6 h-px bg-white/15">
            <motion.div style={{ scaleX: scrollXProgress }} className="h-px origin-left bg-[#d3a676]" />
          </div>
        </div>

        <dialog
          ref={dialogRef}
          aria-label={selected?.title}
          onClose={() => setSelected(null)}
          onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
          className="m-auto w-[min(92vw,900px)] bg-[#f6f4f0] p-0 text-[#232321] backdrop:bg-black/80"
        >
          {selected && (
            <motion.div key={selected.title} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
              <div className="relative aspect-[16/9]">
                <Image src={photo(selected.image)} alt={selected.title} fill unoptimized className="object-cover" />
                <button type="button" aria-label="Close" onClick={() => dialogRef.current?.close()} className={`absolute right-3 top-3 bg-[#232321] p-3 text-white ${focus}`}>
                  <HiX />
                </button>
              </div>
              <div className="p-6 md:p-10">
                <h3 className="text-3xl md:text-4xl">{selected.title}</h3>
                <p className="mt-3 max-w-xl leading-relaxed text-[#6b675f]">{selected.summary}</p>
                <dl className="mt-6 grid grid-cols-3 gap-4 border-y border-black/10 py-4">
                  {[['Type', selected.type], ['Floor area', selected.size], ['Build time', selected.duration]].map(([label, value]) => (
                    <div key={label}>
                      <dt className="text-xs text-[#77736c]">{label}</dt>
                      <dd className="mt-1">{value}</dd>
                    </div>
                  ))}
                </dl>
                <Link href="/#contact" onClick={() => dialogRef.current?.close()} className="mt-6 inline-block bg-[#232321] px-6 py-3 text-sm text-white hover:bg-[#9a6a3a]">
                  Start a similar project
                </Link>
              </div>
            </motion.div>
          )}
        </dialog>
      </section>
    </MotionConfig>
  )
}