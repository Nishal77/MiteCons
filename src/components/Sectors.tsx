import { Building2, Factory, Briefcase, GraduationCap, Home, Compass } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

interface Sector {
  id: string;
  title: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}

const SECTORS: Sector[] = [
  {
    id: "gov",
    title: "Government & Public Sector",
    desc: "Structural audits, project supervision, and technical reporting for PWD, municipal bodies, and government infrastructure projects across Karnataka.",
    icon: Building2,
  },
  {
    id: "ind",
    title: "Industrial & Manufacturing",
    desc: "MEP systems design, HVAC engineering, and structural consultancy for industrial facilities, factories, and manufacturing plant expansions.",
    icon: Factory,
  },
  {
    id: "com",
    title: "Commercial & Mixed-Use",
    desc: "End-to-end building services consultancy for commercial complexes, office developments, and mixed-use projects — from design to handover.",
    icon: Briefcase,
  },
  {
    id: "edu",
    title: "Institutional & Educational",
    desc: "Structural, MEP, and HVAC consultancy for educational institutions, hospitals, and large-scale campus development projects.",
    icon: GraduationCap,
  },
  {
    id: "res",
    title: "Residential & Developers",
    desc: "Structural design, safety assessment, and technical advisory for residential projects — from individual buildings to large housing developments.",
    icon: Home,
  },
  {
    id: "inf",
    title: "Infrastructure & Utilities",
    desc: "Technical consultancy for infrastructure projects including bridges, drainage, utility systems, and public works requiring specialist engineering input.",
    icon: Compass,
  },
];

// ─── Component ───────────────────────────────────────────────────────────────

export default function Sectors() {
  return (
    <section className="w-full bg-white py-20 md:py-28 border-t border-gray-100 select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-16">

          {/* ════ LEFT COLUMN ════ */}
          <div className="w-full lg:w-[40%] flex flex-col items-start lg:sticky lg:top-28 self-start">
            {/* Pill badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-dashed border-black/30 mb-5">
              <span className="text-[13px] font-normal text-black tracking-wide">
                Sectors We Serve
              </span>
            </div>

            {/* Title */}
            <h2 className="text-[32px] md:text-[44px] font-medium text-black leading-[1.15] tracking-[-0.03em] mb-4">
              Consultancy delivered across every major sector
            </h2>

            {/* Description */}
            <p className="text-[15px] text-gray-500 leading-relaxed max-w-md">
              Reliable, expert, and institutionally backed engineering solutions. We bring domain specialization across all infrastructure types to ensure your projects are delivered successfully.
            </p>
          </div>

          {/* ════ RIGHT COLUMN ════ */}
          <div className="w-full lg:w-[60%] flex flex-col gap-6">
            {SECTORS.map((sector) => {
              const Icon = sector.icon;
              return (
                <div
                  key={sector.id}
                  className="flex flex-col gap-4 p-6 md:p-8 bg-white border border-gray-100 rounded-2xl
                             shadow-[0_2px_12px_rgba(0,0,0,0.02)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.04)]
                             transition-all duration-300"
                >
                  {/* Top: Icon + Title */}
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-blue-50/60 text-[#D46724] shrink-0 border border-blue-50/40">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-[18px] md:text-[20px] font-semibold text-black leading-snug tracking-[-0.01em]">
                      {sector.title}
                    </h3>
                  </div>

                  {/* Body: Description */}
                  <p className="text-[14px] text-gray-600 leading-relaxed">
                    {sector.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
