// ─── Data ────────────────────────────────────────────────────────────────────

interface Stat {
  value: string;
  line1: string;
  line2: string;
}

const STATS: Stat[] = [
  {
    value: "10+",
    line1: "Years of Consultancy Excellence",
    line2: "",
  },
  {
    value: "50+",
    line1: "Projects Delivered, Across Karnataka",
    line2: "",
  },
  {
    value: "4+",
    line1: "Core Engineering Disciplines",
    line2: "",
  },
  {
    value: "Gov't",
    line1: "Departments, Industries & Private Clients",
    line2: "",
  },
];

// ─── Component ───────────────────────────────────────────────────────────────

export default function StatsBar() {
  return (
    <section className="w-full bg-[#D46724] overflow-hidden border-b border-black/20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Wrapping all stats */}
        <div
          className="grid grid-cols-2 lg:grid-cols-4 overflow-hidden"
        >
          {STATS.map((stat, i) => (
            <div
              key={i}
              className={[
                // outer padding alignment
                i === 0 ? "pl-0 pr-8 py-10" :
                i === 1 ? "px-6 py-10" :
                i === 2 ? "px-6 py-10" :
                "pl-8 pr-0 py-10",
                // right divider for all except last in each row
                i < STATS.length - 1 ? "border-r border-black/20" : "",
                // bottom divider for top row on mobile (2-col)
                i < 2 ? "border-b border-black/20 lg:border-b-0" : "",
              ].join(" ")}
            >
              {/* Subtle left accent bar on hover */}
              <div
                className="absolute left-0 top-1/4 h-1/2 w-[3px] rounded-r-full
                              "
              />

              {/* Stat value */}
              <span
                className="text-[38px] md:text-[46px] lg:text-[54px] font-medium
                               text-black leading-none tracking-[-0.04em]
                               "
              >
                {stat.value}
              </span>

              {/* Two-line label */}
              <div className="flex flex-col gap-0.5">
                <span className="text-[13px] text-black font-medium leading-snug tracking-tight">
                  {stat.line1}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
