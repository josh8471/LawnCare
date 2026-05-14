"use client";

import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Services", href: "#services" },
    { label: "Gallery", href: "#gallery" },
    { label: "Why Choose Us", href: "#why-us" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav className="bg-[#f4fafd] border-b border-[#c1c8c2] shadow-sm sticky top-0 z-50">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-4 flex items-center justify-between flex-wrap md:flex-nowrap gap-4">
        <div className="font-[family-name:var(--font-montserrat)] text-2xl font-bold text-[#012d1d]">
          Medina&apos;s Lawn Care
        </div>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              className={`font-[family-name:var(--font-work-sans)] text-sm font-semibold transition-colors duration-200 ${
                i === 0
                  ? "text-[#006c48] border-b-2 border-[#006c48]"
                  : "text-[#414844] hover:text-[#006c48]"
              }`}
            >
              {l.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden md:block bg-[#012d1d] text-white px-6 py-2.5 rounded-lg font-[family-name:var(--font-work-sans)] text-sm font-bold hover:bg-[#006c48] transition-all active:scale-95"
        >
          Schedule Free Estimate
        </a>

        <button
          className="md:hidden text-[#012d1d]"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#f4fafd] border-t border-[#c1c8c2] px-6 pt-2 pb-4 space-y-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-[#414844] hover:text-[#006c48] font-semibold font-[family-name:var(--font-work-sans)] text-sm"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="block text-center bg-[#012d1d] text-white px-6 py-3 rounded-lg font-bold text-sm mt-2"
          >
            Schedule Free Estimate
          </a>
        </div>
      )}
    </nav>
  );
}
