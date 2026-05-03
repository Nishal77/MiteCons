"use client";

import Image from "next/image";

// ─── Data ────────────────────────────────────────────────────────────────────

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  title: string;
  image: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    quote:
      "Their strategic insight and hands-on approach helped us streamline operations and unlock new growth opportunities. We saw measurable results within months.",
    author: "Cameron Williamson",
    title: "Stocking associate",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80&auto=format&fit=crop",
  },
  {
    id: "t2",
    quote:
      "Their consultants didn't just offer advice—they rolled up their sleeves and worked alongside us to solve complex challenges and deliver real results.",
    author: "Theresa Webb",
    title: "Medical assistant",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80&auto=format&fit=crop",
  },
  {
    id: "t3",
    quote:
      "One of the things that impressed us most was their transparency and communication. We were kept in the loop at every stage of the project, with regular updates and clear reporting.",
    author: "Annette Black",
    title: "Construction worker",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80&auto=format&fit=crop",
  },
  {
    id: "t4",
    quote:
      "They provided clarity where we had confusion, and structure where we had chaos. It's been one of the best investments we've made as a company.",
    author: "Jane Cooper",
    title: "Mechanic",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80&auto=format&fit=crop",
  },
  {
    id: "t5",
    quote:
      "From the first meeting, they were invested in our success. Their structured process and sharp strategy helped us turn a struggling department into a high-performing unit and boost team productivity, and refocus our entire operation on what truly matters.",
    author: "Arlene McCoy",
    title: "Janitor",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80&auto=format&fit=crop",
  },
  {
    id: "t6",
    quote:
      "As a new company, we lacked structure and needed expert guidance. Their market expertise, financial modeling, and strategic advice set us on a solid growth path.",
    author: "Daniel Stain",
    title: "Sales manager, NovaTech Solutions",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=80&auto=format&fit=crop",
  },
];

// ─── Card ─────────────────────────────────────────────────────────────────────

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <div className="shrink-0 w-[300px] flex flex-col gap-6 bg-white select-none rounded-none">
      {/* Message Box */}
      <div className="bg-[#F7F6F3] p-8 flex flex-col rounded-3xl">
        <span
          className="font-serif text-[64px] leading-[0.6] text-[#4A4A4A] block"
          aria-hidden
        >
          &#x201C;
        </span>

        <p className="font-sans text-base leading-[1.5] text-[#111111] font-normal m-0">
          "{t.quote}"
        </p>
      </div>

      {/* Author Info */}
      <div className="flex items-center gap-3 pl-2">
        <div className="relative w-[46px] h-[46px] rounded-3xl overflow-hidden shrink-0">
          <Image
            src={t.image}
            alt={t.author}
            fill
            className="object-cover"
            
          />
        </div>
        <div>
          <p className="font-sans text-base font-semibold text-[#1A1A1A] m-0 leading-[1.3]">
            {t.author}
          </p>
          <p className="font-sans text-sm text-[#7A7774] m-0 leading-[1.45]">
            {t.title}
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function MiteconsTestimonials() {
  const items = [...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <>
      <style>{`
        @keyframes marquee-single {
          0%   { transform: translateX(0); }
          100% { transform: translateX(calc(-300px * ${TESTIMONIALS.length} - 20px * ${TESTIMONIALS.length})); }
        }
        .marquee-single-track {
          animation: marquee-single 40s linear infinite;
          will-change: transform;
        }
        .marquee-single-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      <section className="w-full bg-white py-20 md:py-28  overflow-hidden">
        {/* ── Header ── */}
        <div className="max-w-7xl mx-auto mb-14 px-6 md:px-12 text-center">
          <div className="inline-flex items-center gap-1.5 text-[#0D7A6F] mb-3.5">
            <svg
              className="w-[15px] h-[15px] fill-current"
              viewBox="0 0 24 24"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
            </svg>
            <span className="text-[13.5px] font-semibold tracking-[0.04em] font-sans">
              Real Stories
            </span>
          </div>

          <h2 className="text-[clamp(30px,4vw,46px)] font-medium text-[#111111] leading-[1.12] tracking-[-0.03em] m-0 font-sans">
            Feedback That Matters
            <br />
            From the People We{" "}
            <em className="font-serif font-light italic">Support</em>
          </h2>
        </div>

        {/* ── Single horizontal marquee row ── */}
        <div className="relative ">
          {/* Left fade mask */}
          <div className="absolute inset-y-0 left-0 w-[140px] bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          {/* Right fade mask */}
          <div className="absolute inset-y-0 right-0 w-[140px] bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          {/* Overflow container */}
          <div className="overflow-hidden w-full">
            <div className="marquee-single-track flex gap-5 w-max px-5 items-stretch">
              {items.map((t, i) => (
                <TestimonialCard key={`${t.id}-${i}`} t={t} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}