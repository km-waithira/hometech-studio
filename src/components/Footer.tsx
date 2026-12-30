
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#181411] text-white">

      {/* TOP DECORATIVE LINE */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#c78665]/70 to-transparent" />

      <div className="mx-auto max-w-7xl px-6">

        {/* MAIN FOOTER */}
        <div className="flex flex-col items-center justify-between gap-10 py-14 md:flex-row">

          {/* BRAND */}
          <div className="text-center md:text-left">
            <Link href="/" className="group inline-block">
              <h2 className="font-serif text-3xl tracking-[3px] transition-colors duration-300 group-hover:text-[#d6a27d]">
                HOMETECH
                <span className="text-[#c78665]">.</span>
              </h2>
            </Link>

            <p className="mt-2 text-[10px] uppercase tracking-[4px] text-gray-500">
              Architecture • Interior • Construction
            </p>
          </div>

          {/* NAVIGATION */}
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-xs uppercase tracking-[2px] text-gray-400">
            <Link href="/" className="transition-colors hover:text-[#d6a27d]">
              Home
            </Link>

            <a href="#projects" className="transition-colors hover:text-[#d6a27d]">
              Projects
            </a>

            <a href="#about" className="transition-colors hover:text-[#d6a27d]">
              About
            </a>

            <a href="#contact" className="transition-colors hover:text-[#d6a27d]">
              Contact
            </a>
          </nav>

          {/* BACK TO TOP */}
          <a
            href="#top"
            className="group flex items-center gap-3 text-xs uppercase tracking-[2px] text-gray-400 transition-colors hover:text-[#d6a27d]"
          >
            Back to top

            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#c78665] group-hover:text-[#d6a27d]">
              ↑
            </span>
          </a>

        </div>

        {/* BOTTOM FOOTER */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-7 text-center md:flex-row">

          <p className="text-xs tracking-wide text-gray-500">
            © 2026 Hometech Studio. All rights reserved.
          </p>

          <p className="text-xs tracking-wide text-gray-500">
            Crafted with precision by{" "}
            <span className="font-medium text-[#d6a27d]">
              Kelvin
            </span>
            .
          </p>

        </div>

      </div>

      {/* BACKGROUND DETAIL */}
      <div className="pointer-events-none absolute -bottom-24 left-1/2 h-40 w-2/3 -translate-x-1/2 rounded-full bg-[#c78665]/5 blur-[100px]" />

    </footer>
  );
}
