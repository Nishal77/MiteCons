import { ArrowUpRight } from 'lucide-react';

const CAPABILITIES = [
  'Strategic Planning',
  'Structural Engineering',
  'Project Management',
  'Risk Assessment',
];

export default function About() {
  return (
    <section id="about" className="w-full bg-[#F5F6F5] py-20 md:py-32 overflow-hidden">
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12">

        <div className="mb-16 md:mb-24">
          <h2 className="text-[40px] md:text-[56px] lg:text-[72px] font-medium leading-[1.05] text-[#111] tracking-[-0.03em] max-w-[1200px]">
            Since 2016, a team of{' '}
            <span className="font-serif italic font-light">experienced</span>{' '}
            engineers delivering strategic, lasting results.
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-8 xl:gap-16">

          {/* Left */}
          <div className="w-full lg:w-[25%] flex flex-col justify-between gap-12 lg:gap-0">
            <p className="text-[#666] text-[15px] leading-[1.6] max-w-[320px]">
              At miteCons, we help businesses navigate infrastructure complexity, unlock operational growth, and achieve lasting transformation through engineering precision.
            </p>
            <div className="border-l-[3px] border-[#1C2CFF] pl-6 py-1">
              <h3 className="text-[56px] md:text-[64px] font-bold text-[#111] leading-none mb-2 tracking-tight">
                150+
              </h3>
              <p className="text-[#333] text-[14px] font-medium tracking-tight">
                Successful Projects Delivered
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="w-full lg:w-[45%]">
            <div className="w-full aspect-[4/4.5] rounded-[32px] overflow-hidden shadow-sm group">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2940&auto=format&fit=crop"
                alt="miteCons team"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          {/* Right */}
          <div className="w-full lg:w-[25%] flex flex-col justify-end gap-6">
            <div className="bg-white rounded-[32px] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
              <div className="mb-6 text-[#1C2CFF] -rotate-45 ml-1">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M16 11V5H17C17.5523 5 18 4.55228 18 4C18 3.44772 17.5523 3 17 3H7C6.44772 3 6 3.44772 6 4C6 4.55228 6.44772 5 7 5H8V11L6 14V16H11V21H13V16H18V14L16 11Z" fill="currentColor" />
                </svg>
              </div>
              <ul className="flex flex-col gap-4 text-[#111] text-[15px] font-medium tracking-tight">
                {CAPABILITIES.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </div>

            <a
              href="#contact"
              className="bg-[#1C2CFF] hover:bg-[#1522c9] transition-colors w-full rounded-[32px] p-2 pl-8 flex items-center justify-between group shadow-md"
            >
              <span className="text-white font-medium text-[15px]">Book A Free Call</span>
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center group-hover:scale-105 transition-transform shadow-sm">
                <ArrowUpRight className="w-5 h-5 text-[#1C2CFF]" strokeWidth={2.5} />
              </div>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
