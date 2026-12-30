
"use client";

import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  const phoneNumber = "254792546773";

  const message =
    "Hello Hometech Studio! I'd like to discuss a construction project. Could you assist me?";

  const whatsappURL =
    `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappURL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Hometech Studio on WhatsApp"
      className="
        group relative
        flex items-center justify-center gap-3
        rounded-full
        border border-white/20
        bg-gradient-to-br from-[#25D366] to-[#128C4A]
        px-5 py-3.5
        text-white
        shadow-[0_8px_30px_rgba(37,211,102,0.28)]
        transition-all duration-500 ease-out
        hover:-translate-y-1
        hover:scale-[1.04]
        hover:shadow-[0_12px_40px_rgba(37,211,102,0.4)]
        active:scale-95
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-white
        focus-visible:ring-offset-2
        focus-visible:ring-offset-black
        overflow-hidden
      "
    >
      {/* Subtle shine effect */}
      <span
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          -translate-x-full
          bg-gradient-to-r
          from-transparent via-white/20 to-transparent
          transition-transform duration-700
          group-hover:translate-x-full
        "
      />

      {/* WhatsApp icon */}
      <span className="relative flex items-center justify-center">
        <FaWhatsapp className="text-[27px] transition-transform duration-300 group-hover:rotate-[-12deg] group-hover:scale-110" />

        {/* Online indicator */}
        <span className="
          absolute -right-1 -top-1
          h-2.5 w-2.5 rounded-full
          border-2 border-[#159B50]
          bg-white
        " />
      </span>

      {/* Text */}
      <span className="relative flex flex-col leading-tight">
        <span className="text-sm font-semibold tracking-wide">
          Let's Talk
        </span>

        <span className="hidden text-[10px] font-medium text-white/80 md:block">
          Chat with our team
        </span>
      </span>

      {/* Arrow */}
      <span className="
        relative ml-1 text-lg
        transition-transform duration-300
        group-hover:translate-x-1
      ">
        →
      </span>
    </a>
  );
}
