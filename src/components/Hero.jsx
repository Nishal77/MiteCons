"use client";

import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="hero"
      className="w-full h-screen min-h-screen bg-[#090A08] text-white overflow-hidden select-none font-sans relative pt-20"
    >
      {/* ════ FULL WIDTH BACKGROUND IMAGE WITH OVERLAY ════ */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Engineering & Strategic Growth"
          fill
          className="object-cover object-right pointer-events-none select-none"
          priority
          sizes="100vw"
        />
        {/* Sleek black/dark gradient overlay from left to right */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-transparent z-10 pointer-events-none" />

        {/* Top edge gradient to smooth out the transition */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#090A08] to-transparent z-10 pointer-events-none" />
      </div>

      {/* ════ CONTENT LAYER (Positioned on top of overlay) ════ */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 min-h-[calc(100vh-80px)] h-full flex flex-col justify-center py-16 lg:py-0 w-full">

        {/* Mini customer/project indicator */}
        <div className="flex items-center gap-3 mb-6 select-none ">
          <span className="text-[12.5px] font-medium text-white/70 backdrop-blur-md rounded-full border border-white/10 px-2 py-1">
            Engineering Consultancy · MITE Moodbidri
          </span>
        </div>

        {/* Primary Heading */}
        <h1 className="text-[38px] sm:text-[46px] md:text-[56px] font-medium text-white tracking-[-0.03em] leading-[1.12] mb-5 max-w-2xl select-none">
          Trusted by Government. Driven by Expertise.
        </h1>

        {/* Brief Desc */}
        <p className="text-[14.5px] sm:text-[15.5px] text-white/60 leading-relaxed max-w-md mb-8 select-none">
          MITECONS delivers precision-led engineering consultancy — Civil,
          Structural, HVAC, and MEP — backed by institutional credibility,
          faculty expertise, and nearly a decade of successful project delivery
          across Karnataka.
        </p>

        {/* Buttons Group */}
        <div className="flex flex-wrap items-center gap-3.5 select-none">
          <Link
            href="#portfolio"
            className="bg-white/10 hover:bg-white/15 text-white b text-[12.5px] font-medium tracking-tight px-7 h-11 rounded-full flex items-center justify-center transition-all duration-200 select-none"
          >
           Our Services
          </Link>
          <Link
            href="#contact"
            className="bg-[#D46724] hover:bg-[#a5e200] text-black text-[12.5px] font-medium tracking-tight   px-7 h-11 rounded-full flex items-center justify-center transition-all duration-200 select-none"
          >
           View Case Studies
          </Link>
        </div>
      </div>
    </section>
  );
}
