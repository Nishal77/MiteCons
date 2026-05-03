import { Link2 } from 'lucide-react';

const TEAM = [
  {
    name: 'Rajan Shetty',
    role: 'Founder & Chief Engineer',
    speciality: 'Structural · 20 yrs',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop',
  },
  {
    name: 'Priya Nair',
    role: 'Head of Civil Infrastructure',
    speciality: 'Civil · 15 yrs',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop',
  },
  {
    name: 'Aditya Hegde',
    role: 'MEP Lead',
    speciality: 'MEP Design · 12 yrs',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1974&auto=format&fit=crop',
  },
  {
    name: 'Sneha Rao',
    role: 'Environmental Consultant',
    speciality: 'EIA · Green Building · 10 yrs',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop',
  },
];

export default function Team() {
  return (
    <section id="team" className="w-full bg-white py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        <div className="mb-16 md:mb-20">
          <p className="text-[#1C2CFF] text-[13px] font-semibold tracking-[0.15em] uppercase mb-4">Our People</p>
          <h2 className="text-[36px] md:text-[52px] lg:text-[64px] font-medium leading-[1.05] text-[#111] tracking-[-0.03em] max-w-[700px]">
            The <span className="font-serif italic font-light">minds</span> behind every project
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM.map(({ name, role, speciality, image }) => (
            <div key={name} className="group flex flex-col gap-4">
              <div className="relative w-full aspect-[3/4] rounded-[24px] overflow-hidden bg-gray-100">
                <img
                  src={image}
                  alt={name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <a
                  href="#"
                  className="absolute top-4 right-4 w-9 h-9 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all translate-y-1 group-hover:translate-y-0 shadow-md"
                  aria-label={`${name} LinkedIn`}
                >
                  <Link2 className="w-4 h-4 text-[#1C2CFF]" />
                </a>
              </div>
              <div>
                <h3 className="text-[17px] font-semibold text-[#111] tracking-tight">{name}</h3>
                <p className="text-[#777] text-[14px] mt-1">{role}</p>
                <p className="text-[#1C2CFF] text-[12px] font-medium mt-1 tracking-wide">{speciality}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
