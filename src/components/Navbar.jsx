'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services', hasDropdown: true },
  { name: 'Projects', href: '#projects' },
  { name: 'Team', href: '#team' },
  { name: 'Internships', href: '#internships' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="absolute top-0 left-0 w-full z-50 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <rect x="2" y="2" width="10" height="10" fill="black" />
            <rect x="12" y="12" width="10" height="10" fill="black" />
          </svg>
          <span className="text-black text-[24px] font-semibold tracking-tight">miteCons</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-10">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="flex items-center gap-1.5 text-gray-600 hover:text-black text-[15px] font-medium transition-colors tracking-tight"
            >
              {item.name}
              {item.hasDropdown && <ChevronDown className="w-4 h-4 text-gray-400" strokeWidth={2.5} />}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="#contact"
          className="hidden lg:flex px-8 py-3.5 bg-black hover:bg-gray-800 text-white text-[14px] font-semibold rounded-full transition-colors items-center shadow-md"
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
        <div className="lg:hidden bg-white/95 backdrop-blur-sm border-t border-gray-100 px-6 py-6 flex flex-col gap-5">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="text-gray-700 text-[16px] font-medium hover:text-black transition-colors"
            >
              {item.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-2 px-6 py-3 bg-black text-white text-[14px] font-semibold rounded-full text-center"
          >
            Request Consultation
          </a>
        </div>
      )}
    </nav>
  );
}
