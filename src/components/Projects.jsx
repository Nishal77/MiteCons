import { ArrowUpRight } from 'lucide-react';

const PROJECTS = [
  {
    title: 'Coastal Industrial Park',
    category: 'Civil Infrastructure',
    location: 'Mangaluru, Karnataka',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=2944&auto=format&fit=crop',
  },
  {
    title: 'Tech Campus HQ',
    category: 'Structural Engineering',
    location: 'Bengaluru, Karnataka',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=2940&auto=format&fit=crop',
  },
  {
    title: 'Riverside Bridge Rehab',
    category: 'Civil Infrastructure',
    location: 'Udupi, Karnataka',
    year: '2022',
    image: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=2944&auto=format&fit=crop',
  },
  {
    title: 'Green Data Centre',
    category: 'MEP Design',
    location: 'Hyderabad, Telangana',
    year: '2022',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2934&auto=format&fit=crop',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="w-full bg-[#F5F6F5] py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-20">
          <h2 className="text-[36px] md:text-[52px] lg:text-[64px] font-medium leading-[1.05] text-[#111] tracking-[-0.03em] max-w-[600px]">
            Featured <span className="font-serif italic font-light">projects</span>
          </h2>
          <a href="#" className="flex items-center gap-2 text-[15px] font-medium text-[#1C2CFF] hover:underline flex-shrink-0">
            View all projects <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((p, i) => (
            <div
              key={p.title}
              className={`group relative rounded-[32px] overflow-hidden cursor-pointer ${i === 0 ? 'md:col-span-2 h-[420px]' : 'h-[320px]'}`}
            >
              <img
                src={p.image}
                alt={p.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

              {/* Info overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-8 flex items-end justify-between">
                <div>
                  <span className="text-white/60 text-[12px] font-semibold tracking-[0.12em] uppercase block mb-2">
                    {p.category} · {p.location}
                  </span>
                  <h3 className="text-white text-[22px] md:text-[28px] font-semibold tracking-tight">{p.title}</h3>
                </div>
                <div className="w-11 h-11 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 shadow-lg flex-shrink-0 ml-4">
                  <ArrowUpRight className="w-5 h-5 text-[#1C2CFF]" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
