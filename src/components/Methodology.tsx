// ─── Data ────────────────────────────────────────────────────────────────────

interface Step {
  num: string;
  title: string;
  desc: string;
}

const STEPS: Step[] = [
  {
    num: "01",
    title: "Requirement Study",
    desc: "Site visits, briefs & scope definition",
  },
  {
    num: "02",
    title: "Technical Analysis",
    desc: "Feasibility, modelling & assessment",
  },
  {
    num: "03",
    title: "Design & Documentation",
    desc: "Drawings, reports & BOQ preparation",
  },
  {
    num: "04",
    title: "Review & Approval",
    desc: "QA checks and client sign-off",
  },
  {
    num: "05",
    title: "Delivery & Support",
    desc: "Handover, supervision & follow-up",
  },
];

// ─── Component ───────────────────────────────────────────────────────────────

export default function Methodology() {
  return (
    <section className="w-full bg-white py-20 md:py-28  overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* ── Header text-left ── */}
        <div className="flex flex-col items-start text-left mb-16 max-w-2xl gap-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-dashed border-black/30">
            <span className="text-[13px] font-normal text-black tracking-wide">
              Our Methodology
            </span>
          </div>
          <h2 className="text-[32px] md:text-[44px] font-medium text-black leading-[1.15] tracking-[-0.03em]">
            A structured methodology built on precision and transparency
          </h2>
        </div>

        {/* ── Steps 5-column or list layout ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 select-none">
          {STEPS.map((step, i) => (
            <div key={step.num} className="flex flex-col gap-5">
              {/* Line indicator and step number */}
              <div className="flex items-center gap-4">
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-50 border border-gray-200 text-[14px] font-medium text-black shrink-0">
                  {step.num}
                </span>
                {i < STEPS.length - 1 && (
                  <div className="hidden lg:block h-px bg-gray-200 flex-1" />
                )}
              </div>

              {/* Step info */}
              <div className="flex flex-col gap-1.5 pr-2">
                <h3 className="text-[17px] font-medium text-black leading-snug tracking-[-0.01em]">
                  {step.title}
                </h3>
                <p className="text-[13.5px] text-black/60 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
