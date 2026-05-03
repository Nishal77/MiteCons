"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Advantage", href: "#advantage" },
  { name: "Methodology", href: "#methodology" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="w-full bg-white border-b border-gray-100 select-none z-50 fixed top-0 left-0 h-20 flex items-center shadow-[0_1px_12px_rgba(0,0,0,0.02)]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 select-none">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="shrink-0">
            <rect x="2" y="2" width="10" height="10" fill="black" />
            <rect x="12" y="12" width="10" height="10" fill="black" />
          </svg>
          <span className="text-black text-[22px] font-bold tracking-tight uppercase">miteCons</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-9">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-gray-600 hover:text-black text-[14.5px] font-medium transition-colors tracking-tight select-none"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="#contact"
          className="hidden lg:flex px-6 py-3 bg-[#D46724] hover:bg-[#D46724]/70 text-black text-[13.5px] font-medium rounded-full transition-colors items-center select-none"
        >
          Request Consultation
        </a>

        {/* Mobile toggle */}
        <button
          className="lg:hidden p-2 text-black"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="absolute top-20 left-0 w-full bg-white border-b border-gray-100 px-6 py-6 flex flex-col gap-5 lg:hidden shadow-lg">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="text-gray-700 text-[16px] font-medium hover:text-black transition-colors select-none"
            >
              {item.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-2 px-6 py-3 bg-black text-white text-[14px] font-semibold rounded-full text-center select-none"
          >
            Request Consultation
          </a>
        </div>
      )}
    </nav>
  );
}
