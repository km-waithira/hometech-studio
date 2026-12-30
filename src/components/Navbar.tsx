'use client'

import Link from 'next/link'
import Image from 'next/image'
import type { MouseEventHandler } from 'react'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useScroll,
} from 'framer-motion'
import { HiOutlineMenuAlt3, HiX } from 'react-icons/hi'

const LINKS = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'services', label: 'Services', href: '/#services' },
  { id: 'projects', label: 'Projects', href: '/#projects' },
  { id: 'contact', label: 'Contact', href: '/#contact' },
]

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9a6a3a]'

type LogoProps = {
  light?: boolean
  small?: boolean
  onClick?: MouseEventHandler<HTMLAnchorElement>
}

function Logo({
  light = false,
  small = false,
  onClick,
}: LogoProps) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Hometech Studio, home"
      className={`flex select-none items-center gap-3 leading-none ${focusRing}`}
    >
      <Image
        src="/images/hometech-logo-mark.png"
        alt=""
        width={1200}
        height={1200}
        priority
        className={`shrink-0 rounded-xl object-contain transition-all duration-300 ${
          small
            ? 'h-9 w-9 md:h-11 md:w-11'
            : 'h-11 w-11 md:h-14 md:w-14'
        }`}
      />

      <span className="flex flex-col leading-none">
        <span
          className={`font-logo transition-all duration-300 ${
            light ? 'text-[#f6f4f0]' : 'text-[#232321]'
          } ${
            small
              ? 'text-[21px] md:text-[26px]'
              : 'text-[24px] md:text-[34px]'
          }`}
        >
          Hometech
        </span>

        <span
          className={`ml-0.5 mt-1 text-[9px] uppercase tracking-[0.45em] ${
            light ? 'text-[#b9b4aa]' : 'text-[#77736c]'
          }`}
        >
          Studio
        </span>
      </span>
    </Link>
  )
}

export default function Navbar() {
  const pathname = usePathname()

  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<string | null>('home')
  const [hovered, setHovered] = useState<string | null>(null)

  const menuRef = useRef<HTMLDivElement | null>(null)
  const toggleRef = useRef<HTMLButtonElement | null>(null)

  const { scrollYProgress } = useScroll()

  // Compact header and highlight the section in view
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)

      if (pathname !== '/') {
        setActive(null)
        return
      }

      let current = 'home'

      LINKS.slice(1).forEach(({ id }) => {
        const el = document.getElementById(id)

        if (
          el &&
          el.getBoundingClientRect().top <= window.innerHeight * 0.35
        ) {
          current = id
        }
      })

      const atBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
          document.body.scrollHeight - 4

      if (atBottom && document.getElementById('contact')) {
        current = 'contact'
      }

      setActive(current)
    }

    onScroll()

    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [pathname])

  // Mobile menu: scroll lock, Escape, focus trap and desktop resize
  useEffect(() => {
    if (!open) return

    const toggle = toggleRef.current
    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'

    const items = (): HTMLElement[] =>
      Array.from(
        menuRef.current?.querySelectorAll<HTMLElement>('a, button') ?? []
      )

    items()[0]?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        return
      }

      if (e.key !== 'Tab') return

      const list = items()

      if (list.length === 0) return

      const first = list[0]
      const last = list[list.length - 1]

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    const desktop = window.matchMedia('(min-width: 768px)')

    const onResize = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setOpen(false)
      }
    }

    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onResize)

    return () => {
      document.body.style.overflow = previousOverflow

      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onResize)

      toggle?.focus({ preventScroll: true })
    }
  }, [open])

  const marker = hovered ?? active

  return (
    <MotionConfig reducedMotion="user">
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl transition-colors duration-300 ${
          scrolled
            ? 'border-black/10 bg-[#fbfaf8]/90'
            : 'border-transparent bg-[#fbfaf8]/60'
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-300 md:px-8 ${
            scrolled ? 'py-3' : 'py-5 md:py-6'
          }`}
        >
          <Logo small={scrolled} />

          {/* Desktop navigation */}
          <nav
            aria-label="Main"
            onMouseLeave={() => setHovered(null)}
            className="hidden items-center gap-1 md:flex"
          >
            {LINKS.slice(0, 3).map(({ id, label, href }) => (
              <Link
                key={id}
                href={href}
                onMouseEnter={() => setHovered(id)}
                onFocus={() => setHovered(id)}
                onBlur={() => setHovered(null)}
                aria-current={active === id ? 'location' : undefined}
                className={`relative px-4 py-2 text-[15px] font-medium transition-colors ${
                  marker === id
                    ? 'text-[#232321]'
                    : 'text-[#6b675f]'
                } ${focusRing}`}
              >
                {label}

                {marker === id && (
                  <motion.span
                    layoutId="nav-marker"
                    transition={{
                      type: 'spring',
                      stiffness: 420,
                      damping: 34,
                    }}
                    className="absolute inset-x-4 -bottom-0.5 h-[2px] bg-[#9a6a3a]"
                  />
                )}
              </Link>
            ))}

            <Link
              href="/#contact"
              className={`ml-6 bg-[#232321] px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-[#9a6a3a] ${focusRing}`}
            >
              Start a project
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            className={`-mr-2 p-2 text-3xl text-[#232321] md:hidden ${focusRing}`}
          >
            <HiOutlineMenuAlt3 />
          </button>
        </div>

        {/* Reading progress */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: scrollYProgress }}
          className="absolute -bottom-px left-0 h-px w-full origin-left bg-[#9a6a3a]"
        />
      </header>

      {/* Mobile navigation overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0, y: '-4%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-4%' }}
            transition={{
              duration: 0.25,
              ease: 'easeOut',
            }}
            className="fixed inset-0 z-[999] flex flex-col overflow-y-auto bg-[#232321] px-5 pb-8 md:hidden"
          >
            <div className="flex items-center justify-between py-5">
              <Logo
                light
                onClick={() => setOpen(false)}
              />

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className={`-mr-2 p-2 text-3xl text-white ${focusRing}`}
              >
                <HiX />
              </button>
            </div>

            <nav
              aria-label="Mobile"
              className="mt-8 flex flex-col"
            >
              {LINKS.map(({ id, label, href }) => (
                <Link
                  key={id}
                  href={href}
                  onClick={() => setOpen(false)}
                  aria-current={active === id ? 'location' : undefined}
                  className={`border-b border-white/10 py-5 text-4xl font-light ${
                    active === id
                      ? 'text-[#d3a676]'
                      : 'text-[#f6f4f0]'
                  } ${focusRing}`}
                >
                  {label}
                </Link>
              ))}
            </nav>

            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className={`mt-auto bg-[#f6f4f0] py-4 text-center font-medium text-[#232321] ${focusRing}`}
            >
              Start a project
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  )
}
