"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

interface Project {
  id: string;
  category: string;
  title: string;
  desc: string;
  image: string;
}

const CATEGORIES = ["All", "Civil & Structural", "MEP", "HVAC"];

const PROJECTS: Project[] = [
  {
    id: "p1",
    category: "Civil & Structural",
    title: "Structural Audit — Government Admin Building, DK District",
    desc: "Comprehensive safety assessment, structural analysis and technical reporting.",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80&auto=format&fit=crop",
  },
  {
    id: "p2",
    category: "MEP",
    title: "MEP Design — Industrial Facility, Mangalore",
    desc: "Complete MEP consultancy including electrical layout, plumbing design and fire protection system planning.",
    image:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80&auto=format&fit=crop",
  },
  {
    id: "p3",
    category: "HVAC",
    title: "HVAC Planning — Institutional Campus, Udupi",
    desc: "Energy-efficient HVAC system design for a multi-block campus with zone-based environmental controls.",
    image:
      "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80&auto=format&fit=crop",
  },
];

// ─── Component ───────────────────────────────────────────────────────────────

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section className="w-full bg-white py-20 md:py-24  overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* ── Header Row with View All CTA ── */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12 md:mb-16">
          <div className="flex flex-col items-start gap-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-dashed border-black/30">
              <span className="text-[13px] font-normal text-black tracking-wide">
                Case Studies
              </span>
            </div>
            <h2 className="text-[32px] md:text-[44px] font-medium text-black leading-[1.15] tracking-[-0.03em]">
              A decade of projects built on precision
            </h2>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-black
                       hover:text-gray-600 transition-colors group pb-1"
          >
            View All Projects
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* ── Category Filters ── */}
        <div className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={[
                  "px-4 py-2 text-[13.5px] font-medium transition-all rounded-lg duration-200 border",
                  isActive
                    ? "bg-black text-white border-black"
                    : "bg-white text-black border-gray-200 hover:bg-gray-50",
                ].join(" ")}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* ── Dynamic Projects Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredProjects.map((p) => (
            <div
              key={p.id}
              className="group flex flex-col gap-5 cursor-pointer"
            >
              {/* Image box */}
              <div
                className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100
                              shadow-[0_2px_15px_rgba(0,0,0,0.03)] group-hover:shadow-[0_4px_20px_rgba(0,0,0,0.06)]
                              transition-shadow duration-300"
              >
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>

              {/* Title & Description */}
              <div className="flex flex-col gap-2 pr-1">
                <span className="text-[11.5px] font-semibold tracking-wider text-[#D46724] uppercase">
                  {p.category}
                </span>
                <h3 className="text-[18px] font-medium text-black leading-snug tracking-[-0.01em] group-hover:text-gray-600 transition-colors">
                  {p.title}
                </h3>
                <p className="text-[13.5px] text-black/60 leading-relaxed">
                  {p.desc}
                </p>

                {/* View Case Study */}
                <div className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-black mt-1.5 group-hover:text-gray-600 transition-colors duration-200">
                  <span>View Case Study</span>
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-black text-white group-hover:bg-gray-600 transition-colors duration-200 shrink-0">
                    <ArrowUpRight className="w-3 h-3" strokeWidth={2.5} />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
