'use client'

import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

// Replace these with your real records. Everything shown is calculated from them.
const COMPANY = {
  foundedOn: '2016-01-01', // YYYY-MM-DD
  projectsCompleted: 100,
  teamMembers: 50,
  feedback: { satisfied: 98, responses: 100 }, // clients surveyed
}

/** Full years since a date, so the figure never rounds up early. */
function yearsSince(isoDate: string, now = new Date()) {
  const [y, m, d] = isoDate.split('-').map(Number)
  const beforeAnniversary =
    now.getMonth() + 1 < m || (now.getMonth() + 1 === m && now.getDate() < d)
  return Math.max(0, now.getFullYear() - y - (beforeAnniversary ? 1 : 0))
}

/** Rounds down, so "100+" is always true. */
const floorTo = (value: number, step: number) =>
  value < step ? value : Math.floor(value / step) * step

function getStats() {
  const { foundedOn, projectsCompleted, teamMembers, feedback } = COMPANY

  const stats = [
    { label: 'Projects completed', value: floorTo(projectsCompleted, 10), suffix: '+' },
    { label: 'Years of experience', value: yearsSince(foundedOn), suffix: '+' },
    { label: 'People on our team', value: floorTo(teamMembers, 5), suffix: '+' },
  ]

  // No survey responses means no satisfaction claim
  if (feedback.responses > 0) {
    stats.push({
      label: 'Client satisfaction',
      value: Math.floor((feedback.satisfied / feedback.responses) * 100),
      suffix: '%',
    })
  }

  return stats
}

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const visible = useInView(ref) // any part on screen
  const ready = useInView(ref, { amount: 0.6 }) // mostly on screen
  const reduceMotion = useReducedMotion()
  const [display, setDisplay] = useState(value)
  const [play, setPlay] = useState(false)

  // Start when mostly visible; re-arm only after it has fully left the screen
  useEffect(() => {
    if (ready) setPlay(true)
    else if (!visible) setPlay(false)
  }, [ready, visible])

  useEffect(() => {
    if (reduceMotion) return setDisplay(value)
    if (!play) return setDisplay(0)
    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    })
    return () => controls.stop()
  }, [play, reduceMotion, value])

  return (
    <span ref={ref}>
      <span className="sr-only">{value + suffix}</span>
      <span aria-hidden="true" suppressHydrationWarning>
        {display}
      </span>
      <span aria-hidden="true" className="ml-1 text-[0.5em] text-[#d3a676]">
        {suffix}
      </span>
    </span>
  )
}

export default function Stats() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref)
  const [stats, setStats] = useState(getStats)

  // Recalculate on every visit, so date-based figures stay current
  useEffect(() => {
    if (inView) setStats(getStats())
  }, [inView])

  return (
    <section ref={ref} aria-label="Company figures" className="bg-[#232321] py-16 text-[#f6f4f0] md:py-24">
      <dl
        className={`mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-12 px-5 md:px-8 ${
          stats.length === 4 ? 'md:grid-cols-4' : 'md:grid-cols-3'
        }`}
      >
        {stats.map(({ label, value, suffix }) => (
          <div key={label} className="flex flex-col-reverse justify-end border-l border-[#d3a676]/40 pl-4 md:pl-7">
            <dt className="mt-3 text-sm text-[#b9b4aa] md:text-base">{label}</dt>
            <dd className="text-5xl font-extralight leading-none tabular-nums tracking-tight md:text-7xl">
              <CountUp value={value} suffix={suffix} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}