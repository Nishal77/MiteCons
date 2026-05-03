import React from "react";
import Image from "next/image";

// ─── Data ────────────────────────────────────────────────────────────────────

const STATS = [
  { value: "~10", label: "Years of Active Consultancy" },
  { value: "50+", label: "Projects Delivered" },
  { value: "4+", label: "Engineering Disciplines" },
  { value: "30+", label: "Engineering Disciplines" },
];

const LOGOS: { id: number; name: string }[] = [
  { id: 1, name: "NAAC A+ Grade" },
  { id: 2, name: "AICTE, New Delhi" },
  { id: 3, name: "ISO 9001:2015" },
  { id: 4, name: "VTU Belagavi" },
];

const AVATARS = [
  "https://i.pravatar.cc/80?img=12",
  "https://i.pravatar.cc/80?img=33",
  "https://i.pravatar.cc/80?img=56",
];

// ─── Logo SVG Icons ───────────────────────────────────────────────────────────

function LogoMark({ id }: { id: number }) {
  const marks: React.ReactNode[] = [
    <svg
      viewBox="0 0 32 32"
      className="w-5 h-5 shrink-0"
      fill="currentColor"
      aria-hidden="true"
      key="1"
    >
      <path d="M16 2 L4 8 L4 18 C4 24.6 9.4 30.6 16 32 C22.6 30.6 28 24.6 28 18 L28 8 Z M16 6 L24 10 L24 18 C24 22.8 20.6 27 16 28.4 C11.4 27 8 22.8 8 18 L8 10 Z" />
    </svg>,
    <svg
      viewBox="0 0 32 32"
      className="w-5 h-5 shrink-0"
      fill="currentColor"
      aria-hidden="true"
      key="2"
    >
      <path d="M28 4 L4 14 L12 18 L16 28 L28 4Z M14 17 L10 15 L22 8 Z M17 19 L15 11 L22 8 Z" />
    </svg>,
    <svg
      viewBox="0 0 32 32"
      className="w-5 h-5 shrink-0"
      fill="currentColor"
      aria-hidden="true"
      key="3"
    >
      <path d="M16 2a14 14 0 100 28A14 14 0 0016 2zm0 2c1.1 0 2.8 1.8 4 5H12c1.2-3.2 2.9-5 4-5zm-5.6 7h11.2c.3 1 .4 1.9.4 3s-.1 2-.4 3H10.4A11 11 0 0110 14c0-1.1.1-2 .4-3zm-4.8 0h3a11.3 11.3 0 000 6h-3a12 12 0 010-6zm16.8 0h3a12 12 0 010 6h-3a11.3 11.3 0 000-6zM16 28c-1.1 0-2.8-1.8-4-5h8c-1.2 3.2-2.9 5-4 5z" />
    </svg>,
    <svg
      viewBox="0 0 32 32"
      className="w-5 h-5 shrink-0"
      fill="currentColor"
      aria-hidden="true"
      key="4"
    >
      <path d="M22 6C10 9 7 18 4 24L6 26L8 24C11 21 15 17 22 17C25 11 22 6 22 6L20 9Z" />
    </svg>,
  ];
  return <>{marks[(id - 1) % marks.length]}</>;
}

// ─── Component ───────────────────────────────────────────────────────────────

export default function WhyMitecons() {
  return (
    <section className="w-full bg-white border-t border-gray-100">
      {/* ── Two-column main body ── */}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row min-h-[520px]">
          {/* ════ LEFT COLUMN ════ */}
          <div
            className="w-full lg:w-[300px] shrink-0 flex flex-col justify-between
                          py-16 md:py-24 lg:pr-12"
          >
            {/* Top: dashed badge */}
            <div>
              <span
                className="inline-block px-4 py-2 text-[13px] font-normal text-gray-700 tracking-wide"
                style={{
                  border: "1.5px dashed #d1d5db",
                  borderRadius: "4px",
                }}
              >
                Our Approach
              </span>
            </div>

            {/* Bottom: large overlapping avatars + trust text */}
            <div className="flex items-center gap-4 mt-auto pt-16">
              {/* Overlapping avatar circles — larger (72px) */}
              <div className="flex items-center shrink-0">
                {AVATARS.map((src, i) => (
                  <div
                    key={i}
                    className="relative w-9 h-9 rounded-full border-2 border-white overflow-hidden shadow-md"
                    style={{
                      marginLeft: i === 0 ? 0 : "-10px",
                      zIndex: AVATARS.length - i,
                    }}
                  >
                    <Image
                      src={src}
                      alt={`Client ${i + 1}`}
                      fill
                      className="object-cover"
                      sizes="36px"
                    />
                  </div>
                ))}
              </div>

              {/* Trust copy — right of avatars */}
              <p className="text-[15px] text-gray-500 leading-snug font-normal ">
               Recognised by
              </p>
            </div>
          </div>

          {/* ════ RIGHT COLUMN ════ */}
          <div className="flex-1 flex flex-col justify-between py-16 md:py-24 lg:pl-14">
            {/* Editorial headline — last clause fades to gray */}
            <h2 className="text-[28px] md:text-[36px] lg:text-[30px] font-medium text-black leading-[1.2] tracking-[-0.025em] mb-14">
              We believe in creating meaningful progress through clarity,
              strategy, and intentional coaching. Our mission is to help
              individuals grow with purpose, guided by proven frameworks and
              practical actions that lead to lasting results.
            </h2>

            {/* Stats row — full width with vertical dividers */}
            <div className="flex items-stretch w-full">
              {STATS.map(({ value, label }, i) => (
                <div
                  key={i}
                  className="group flex flex-col gap-1 flex-1 pl-5 border-l-2 border-gray-200
                             transition-all duration-300 hover:-translate-y-0.5 cursor-default"
                >
                  <span
                    className="text-[32px] md:text-[40px] font-semibold text-[#0a0a0a] leading-none tracking-[-0.04em]
                               group-hover:text-gray-500 transition-colors duration-300"
                  >
                    {value}
                  </span>
                  <span className="text-[11.5px] text-gray-400 tracking-wide mt-1 leading-snug">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Full-width logo strip ── */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pb-16 md:pb-24">
        <div className="grid grid-cols-2 md:grid-cols-4 border border-gray-200 rounded-xl overflow-hidden">
          {LOGOS.map((logo, i) => (
            <div
              key={logo.id}
              className={[
                "flex items-center justify-center gap-2.5 px-8 py-7",
                "text-gray-400 hover:text-gray-600 transition-colors duration-300 cursor-pointer",
                i < LOGOS.length - 1 ? "border-r border-gray-200" : "",
              ].join(" ")}
            >
              <LogoMark id={logo.id} />
              <span className="text-[14px] font-semibold tracking-tight whitespace-nowrap">
                {logo.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
