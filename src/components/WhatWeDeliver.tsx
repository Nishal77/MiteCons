import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

interface Service {
  num: string;
  title: string;
  body: string;
  cta: string;
  image: string;
  imageAlt: string;
}

const SERVICES: Service[] = [
  {
    num: "01",
    title: "1. Civil & Structural Engineering",
    body: "Structural design, safety assessments, material testing and project supervision for all building types.",
    cta: "Explore",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=85&auto=format&fit=crop",
    imageAlt: "Structural engineering",
  },
  {
    num: "02",
    title: "2. HVAC Systems Design",
    body: "Energy-efficient HVAC planning, system optimisation, and indoor environmental quality management.",
    cta: "Explore",
    image:
      "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=85&auto=format&fit=crop",
    imageAlt: "HVAC systems",
  },
  {
    num: "03",
    title: "3. MEP Engineering",
    body: "Mechanical, Electrical & Plumbing consultancy — power distribution, fire protection, and integrated building services.",
    cta: "Explore",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=85&auto=format&fit=crop",
    imageAlt: "MEP engineering",
  },
  {
    num: "04",
    title: "4. Internships & Training",
    body: "Real-world engineering exposure for students and young professionals, bridging academia with industry.",
    cta: "Learn More",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=85&auto=format&fit=crop",
    imageAlt: "Internships and training",
  },
];

// ─── Component ───────────────────────────────────────────────────────────────

export default function WhatWeDeliver() {
  return (
    <section
      id="what-we-deliver"
      className="w-full bg-white py-20 md:py-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* ── Centered Header ── */}
        <div className="flex flex-col items-center text-center mb-14 md:mb-16 gap-4">
          {/* Pill badge */}
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg
                          border border-dashed border-black/30"
          >
            <span className="text-[13px] font-normal text-black tracking-wide">
              What We Deliver
            </span>
          </div>

          {/* Title */}
          <h2
            className="text-[24px] md:text-[32px] lg:text-[40px] font-medium text-[#0a0a0a]
                         leading-[1.1] tracking-[-0.03em] max-w-[680px]"
          >
            Integrated consultancy across every domain
          </h2>

          {/* Subtitle */}
          <p className="text-[14.5px] md:text-[16px] text-gray-500 leading-relaxed max-w-[480px]">
            From structural analysis to HVAC systems — complete engineering
            solutions under one institutional roof.
          </p>
        </div>

        {/* ── 4-column horizontal card row ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((s) => (
            <div key={s.num} className="group flex flex-col gap-4 cursor-pointer">
              {/* Image card */}
              <div
                className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100
                              shadow-[0_8px_30px_rgba(0,0,0,0.08)] group-hover:shadow-[0_16px_40px_rgba(0,0,0,0.14)]
                              transition-shadow duration-500"
              >
                <Image
                  src={s.image}
                  alt={s.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                {/* Gradient overlay — stronger at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/5 to-transparent" />
              </div>

              {/* Text content below image */}
              <div className="flex flex-col gap-2 px-1">
                <h3
                  className="text-[16px] md:text-[17px] font-semibold text-[#0a0a0a]
                               leading-snug tracking-[-0.02em] group-hover:text-gray-600
                               transition-colors duration-200"
                >
                  {s.title}
                </h3>
                <p className="text-[12.5px] text-gray-400 leading-relaxed">
                  {s.body}
                </p>

                {/* CTA link */}
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-[12px] font-medium
                             text-[#0a0a0a] mt-1 group-hover:gap-2.5 transition-all duration-200 w-fit"
                >
                  {s.cta}
                  <span
                    className="inline-flex items-center justify-center w-5 h-5
                                   rounded-full bg-[#0a0a0a] shrink-0
                                   group-hover:bg-gray-600 transition-colors duration-200"
                  >
                    <ArrowUpRight
                      className="w-3 h-3 text-white"
                      strokeWidth={2.5}
                    />
                  </span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
