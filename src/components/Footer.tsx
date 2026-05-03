"use client";

import Link from "next/link";

// ─── Data ────────────────────────────────────────────────────────────────────

const LINKS = {
  "Main Pages": ["Home", "About Us", "Services", "Projects"],
  Company: ["Contact", "Careers", "Team", "News"],
  Expertise: ["Structural", "Civil", "MEP Design", "Consulting"],
};

// ─── Component ───────────────────────────────────────────────────────────────

export default function Footer() {
  return (
    <footer className="w-full bg-[#1C4E9B] font-sans pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-20">
        
        {/* Top Section: Newsletter & Links */}
        <div className="flex flex-col lg:flex-row justify-between gap-16 lg:gap-8">
          
          {/* Newsletter */}
          <div className="w-full lg:w-[40%] flex flex-col gap-6">
            <h3 className="text-xl font-medium text-white">Newsletter</h3>
            
            <form className="flex items-center w-full max-w-md bg-white border border-gray-200 rounded-full p-1.5 focus-within:border-[#211FDA] focus-within:ring-1 focus-within:ring-[#211FDA] transition-all">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 bg-transparent px-4 py-2 text-sm text-gray-900 placeholder:text-gray-400 outline-none w-full"
                required
              />
              <button
                type="submit"
                className="flex items-center gap-2 bg-black hover:bg-[#1A18B8] transition-colors text-white text-sm font-medium py-1.5 pl-4 pr-1.5 rounded-full shrink-0"
              >
                Subscribe
                <div className="bg-white text-[#211FDA] p-1.5 rounded-full flex items-center justify-center">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </div>
              </button>
            </form>
            
            <p className="text-sm text-white mt-2">
              Let's transform your vision into results.
            </p>
          </div>

          {/* Links Grid */}
          <div className="w-full lg:w-[50%] grid grid-cols-2 md:grid-cols-3 gap-10 lg:gap-16">
            {Object.entries(LINKS).map(([title, items]) => (
              <div key={title} className="flex flex-col gap-5">
                <h4 className="text-lg font-medium text-white">{title}</h4>
                <ul className="flex flex-col gap-3.5">
                  {items.map((item) => (
                    <li key={item}>
                      <Link
                        href="#"
                        className="text-sm text-white hover:text-white/60 transition-colors"
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Middle Section: Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="flex flex-col gap-1">
            <span className="text-sm text-white">Email</span>
            <a href="mailto:hello@mitecons.in" className="text-lg font-medium text-white hover:text-white/60 transition-colors">
              hello@mitecons.in
            </a>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-sm text-white">Visit Us</span>
            <p className="text-lg font-medium text-white hover:text-white/60">
              Mangaluru, Karnataka 575001 India
            </p>
          </div>
          <div className="flex flex-col gap-1 md:text-right">
            <span className="text-sm text-white">Call us Now</span>
            <a href="tel:+919876543210" className="text-lg font-medium text-white hover:text-white/60 transition-colors">
              +91 98765 43210
            </a>
          </div>
        </div>

        {/* Bottom Section: Blue Banner */}
        <div className="w-full  flex flex-col gap-10">
          
          {/* Banner Top */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <Link href="/" className="text-white text-3xl md:text-4xl font-bold tracking-tight uppercase">
              miteCons
            </Link>
            <div className="flex items-center gap-6 text-sm text-white/90">
              <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
              <span className="w-1.5 h-1.5 rounded-full bg-white/50"></span>
              <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            </div>
          </div>

          {/* Divider */}
          <hr className="border-white/20" />

          {/* Banner Bottom */}
          <div className="flex flex-col-reverse md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              {["Twitter", "LinkedIn", "Facebook", "Instagram"].map((social) => (
                <Link
                  key={social}
                  href="#"
                  className="text-sm text-white/90 hover:text-white transition-colors"
                >
                  {social}
                </Link>
              ))}
            </div>
            <p className="text-sm text-white/80">
              © {new Date().getFullYear()}. All rights reserved.
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
}