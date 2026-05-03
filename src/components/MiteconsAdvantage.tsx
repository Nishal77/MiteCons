import {
  Shield,
  Award,
  Users,
  BookOpen,
  CheckCircle,
  Lightbulb,
} from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

interface Reason {
  title: string;
  badge: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}

const REASONS: Reason[] = [
  {
    title: "Faculty-Led Expertise",
    badge: "Academic Rigor Meets Field Reality",
    desc: "Projects led by MITE faculty — domain specialists who blend peer-reviewed research methodology with hands-on engineering judgment.",
    icon: BookOpen,
  },
  {
    title: "Institutional Accountability",
    badge: "NAAC A+ Standards. Always.",
    desc: "Every deliverable is held to the quality benchmarks of ISO 9001:2015 certification and NAAC A+ accreditation — non-negotiable standards.",
    icon: Shield,
  },
  {
    title: "Multi-Disciplinary",
    badge: "Civil. Mechanical. Electrical. Together.",
    desc: "Seamless cross-domain collaboration means complex, multi-system projects are managed with a single point of accountability.",
    icon: Users,
  },
  {
    title: "Proven Track Record",
    badge: "Government Trust, Built Over Years",
    desc: "A decade of successful engagements with Karnataka government departments and public sector organisations — a record that speaks for itself.",
    icon: Award,
  },
  {
    title: "Value Engineering",
    badge: "Enterprise Quality. Transparent Pricing.",
    desc: "Institutional cost structures without compromise on output quality. Every rupee of your investment is accounted for and justified.",
    icon: Lightbulb,
  },
  {
    title: "End-to-End Delivery",
    badge: "From Concept to Completion",
    desc: "Requirement analysis, design, documentation, site supervision and technical reports — every phase managed with precision and care.",
    icon: CheckCircle,
  },
];

// ─── Component ───────────────────────────────────────────────────────────────

export default function MiteconsAdvantage() {
  return (
    <section className="w-full bg-[#D46724] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* ── Centered Header ── */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-20">
          <span className="text-[13px] font-normal text-black tracking-wide mb-4 border border-dashed border-black/30 p-2 rounded-lg bg-[#D46724]">
            The MITECONS Advantage
          </span>
          <h2 className="text-[32px] md:text-[44px] font-medium text-black leading-[1.15] tracking-[-0.03em] max-w-[730px]">
            Why government bodies and private developers choose MITECONS
          </h2>
        </div>

        {/* ── 3-Column Premium Divider Grid (White BG, No Hover, No Shadows) ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 select-none bg-[#D46724]">
          {REASONS.map((reason, i) => {
            const Icon = reason.icon;
            return (
              <div
                key={i}
                className={[
                  "flex flex-col gap-4 p-7 md:py-10 bg-[#D46724]",
                  // eliminate outer padding on tablet (2 col)
                  i % 2 === 0 ? "md:pl-0 md:pr-10" : "md:pl-10 md:pr-0",
                  // eliminate outer padding on desktop (3 col)
                  i % 3 === 0
                    ? "lg:pl-0 lg:pr-10"
                    : i % 3 === 1
                      ? "lg:px-10"
                      : "lg:pl-10 lg:pr-0",
                  "border-black/20",
                  // Mobile (1 col)
                  i < 5 ? "border-b" : "",
                  // Tablet (2 col)
                  i % 2 !== 1 ? "md:border-r" : "md:border-r-0",
                  i < 4 ? "md:border-b" : "md:border-b-0",
                  // Desktop (3 col)
                  i % 3 !== 2 ? "lg:border-r" : "lg:border-r-0",
                  i < 3 ? "lg:border-b" : "lg:border-b-0",
                ].join(" ")}
              >
                {/* Top Row: Icon container */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-gray-50 border border-gray-100 text-black">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col gap-2">
                  <h3 className="text-[17px] md:text-[19px] font-medium text-black leading-snug tracking-[-0.02em]">
                    {reason.title}
                  </h3>
                  <span className="text-[11.5px] font-medium text-black tracking-wide bg-orange-50 border border-orange-100 rounded px-2.5 py-1 w-fit mb-1 leading-none">
                    {reason.badge}
                  </span>
                  <p className="text-[13px] text-black leading-relaxed font-normal">
                    {reason.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
