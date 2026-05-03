import { ArrowUpRight } from 'lucide-react';

const SERVICES = [
  {
    number: '01',
    title: 'Structural Engineering',
    description: 'Complete structural analysis, design, and certification for residential, commercial, and industrial buildings.',
  },
  {
    number: '02',
    title: 'Project Management',
    description: 'End-to-end project planning, scheduling, cost control, and delivery management across all construction phases.',
  },
  {
    number: '03',
    title: 'Civil Infrastructure',
    description: 'Roads, bridges, drainage systems, and public infrastructure engineered for durability and compliance.',
  },
  {
    number: '04',
    title: 'Environmental Consulting',
    description: 'EIA studies, sustainability planning, and green building certifications aligned with global standards.',
  },
  {
    number: '05',
    title: 'MEP Design',
    description: 'Mechanical, electrical, and plumbing design integrated seamlessly into your construction workflow.',
  },
  {
    number: '06',
    title: 'Geotechnical Survey',
    description: 'Soil investigation, foundation recommendations, and site suitability reports for safe construction.',
  },
];

export default function Services() {
  return (
    <section id="services" className="w-full bg-white py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-20">
          <h2 className="text-[36px] md:text-[52px] lg:text-[64px] font-medium leading-[1.05] text-[#111] tracking-[-0.03em] max-w-[700px]">
            Services built for <span className="font-serif italic font-light">every scale</span>
          </h2>
          <a
            href="#contact"
            className="flex-shrink-0 flex items-center gap-2 text-[15px] font-medium text-[#1C2CFF] hover:underline"
          >
            All services <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-100 rounded-[24px] overflow-hidden">
          {SERVICES.map((s) => (
            <div
              key={s.number}
              className="bg-white p-8 md:p-10 flex flex-col gap-6 group hover:bg-[#F8F9FA] transition-colors"
            >
              <span className="text-[13px] font-semibold text-[#1C2CFF] tracking-[0.1em]">{s.number}</span>
              <h3 className="text-[20px] font-semibold text-[#111] leading-tight tracking-tight">{s.title}</h3>
              <p className="text-[#777] text-[14px] leading-[1.7] flex-1">{s.description}</p>
              <ArrowUpRight className="w-5 h-5 text-gray-300 group-hover:text-[#1C2CFF] transition-colors" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
