const STATS = [
  { value: '150+', label: 'Projects Delivered', description: 'Across residential, commercial, and industrial sectors' },
  { value: '40+', label: 'Expert Engineers', description: 'Multidisciplinary team with 5–20 years of experience' },
  { value: '₹500Cr+', label: 'Project Value Managed', description: 'Total construction value under our supervision' },
  { value: '98%', label: 'On-Time Delivery', description: 'Industry-leading schedule adherence rate' },
];

export default function ImpactNumbers() {
  return (
    <section className="w-full bg-[#1A1A1A] py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        <p className="text-[#666] text-[13px] font-semibold tracking-[0.15em] uppercase mb-12">Our Impact</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {STATS.map(({ value, label, description }) => (
            <div key={value} className="flex flex-col gap-4">
              <h3 className="text-[56px] md:text-[72px] font-medium text-white leading-none tracking-[-0.04em]">
                {value}
              </h3>
              <div>
                <p className="text-white text-[16px] font-semibold mb-2">{label}</p>
                <p className="text-[#666] text-[14px] leading-[1.6]">{description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
