const STEPS = [
  {
    step: '01',
    title: 'Discovery & Brief',
    description: 'We listen first. A detailed brief, site visit, and stakeholder alignment session define scope, constraints, and success criteria.',
  },
  {
    step: '02',
    title: 'Feasibility & Design',
    description: 'Concept designs, structural schemes, and regulatory pre-checks are prepared and reviewed with you before any commitment.',
  },
  {
    step: '03',
    title: 'Approvals & Permits',
    description: 'We handle all statutory submissions — local body, environmental, fire NOC — coordinating with authorities on your behalf.',
  },
  {
    step: '04',
    title: 'Execution & Supervision',
    description: 'Site engineers and project managers ensure quality, safety, and schedule compliance at every construction milestone.',
  },
  {
    step: '05',
    title: 'Handover & Support',
    description: 'Commissioning, snag resolution, as-built documentation, and 12-month post-handover support included as standard.',
  },
];

export default function Process() {
  return (
    <section className="w-full bg-white py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        <div className="mb-16 md:mb-20">
          <p className="text-[#1C2CFF] text-[13px] font-semibold tracking-[0.15em] uppercase mb-4">How We Work</p>
          <h2 className="text-[36px] md:text-[52px] lg:text-[64px] font-medium leading-[1.05] text-[#111] tracking-[-0.03em] max-w-[800px]">
            A <span className="font-serif italic font-light">clear process</span>, zero surprises
          </h2>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[22px] top-0 bottom-0 w-px bg-gray-100 hidden md:block" />

          <div className="flex flex-col gap-0">
            {STEPS.map(({ step, title, description }, i) => (
              <div
                key={step}
                className="flex gap-8 md:gap-16 items-start group py-8 border-b border-gray-100 last:border-0"
              >
                {/* Step dot */}
                <div className="relative flex-shrink-0 w-11 h-11 rounded-full bg-[#F5F6F5] border-2 border-gray-200 group-hover:border-[#1C2CFF] group-hover:bg-[#1C2CFF] transition-all flex items-center justify-center z-10">
                  <span className="text-[12px] font-bold text-gray-400 group-hover:text-white transition-colors">{i + 1}</span>
                </div>

                <div className="flex flex-col md:flex-row gap-4 md:gap-16 flex-1 pt-2">
                  <div className="w-full md:w-[200px] flex-shrink-0">
                    <span className="text-[12px] font-semibold text-[#1C2CFF] tracking-[0.1em] uppercase">{step}</span>
                    <h3 className="text-[20px] font-semibold text-[#111] tracking-tight mt-1">{title}</h3>
                  </div>
                  <p className="text-[#777] text-[15px] leading-[1.7] max-w-[560px]">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
