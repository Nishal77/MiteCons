import React from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

const navItems = [
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services', hasDropdown: true },
  { name: 'Projects', href: '/projects' },
  { name: 'Team', href: '/team' },
  { name: 'Internships', href: '/internships' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  return (
    <nav className="absolute top-0 left-0 w-full z-50 bg-transparent flex items-center justify-between px-8 md:px-16 lg:px-24 py-8">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="2" width="10" height="10" fill="black" />
          <rect x="12" y="12" width="10" height="10" fill="black" />
        </svg>
        <Link href="/" className="text-black text-[24px] font-semibold tracking-tight">
          miteCons
        </Link>
      </div>

      {/* Navigation Links */}
      <div className="hidden lg:flex items-center gap-10">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="flex items-center gap-1.5 text-gray-600 hover:text-black text-[15px] font-medium transition-colors tracking-tight"
          >
            {item.name}
            {item.hasDropdown && <ChevronDown className="w-4 h-4 text-gray-400" strokeWidth={2.5} />}
          </Link>
        ))}
      </div>
      
      {/* Right Action */}
      <Link 
        href="/consultation" 
        className="px-8 py-3.5 bg-black hover:bg-gray-800 text-white text-[14px] font-semibold rounded-full transition-colors flex items-center shadow-md"
      >
        Request Consultation
      </Link>
    </nav>
  );
}
