import { Pin, ArrowUpRight } from 'lucide-react';

export default function AboutSection() {
  return (
    <section className="w-full bg-[#F5F6F5] py-20 md:py-32 font-sans overflow-hidden">
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12">
        
        {/* Top Massive Heading */}
        <div className="mb-16 md:mb-24">
          <h2 className="text-[40px] md:text-[56px] lg:text-[72px] font-medium leading-[1.05] text-[#111] tracking-[-0.03em] max-w-[1200px]">
            Since 2016, we're a team of all in all{' '}
            <span className="font-serif italic text-black font-light">experienced</span>{' '}
            consultations, combine for strategic instant.
          </h2>
        </div>

        {/* 3-Column Layout */}
        <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-8 xl:gap-16">
          
          {/* Left Column */}
          <div className="w-full lg:w-[25%] flex flex-col justify-between">
            {/* Paragraph */}
            <p className="text-[#666] text-[15px] leading-[1.6] max-w-[320px]">
              At Optimo, We help businesses navigate complexity unlock to growth achieve lasting transformation with a team of experienced consultations, We can combine for strategic instant.
            </p>
            
            {/* Stat Block */}
            <div className="mt-12 lg:mt-0 border-l-[3px] border-[#1C2CFF] pl-6 py-1 flex flex-col justify-center">
              <h3 className="text-[56px] md:text-[64px] font-bold text-[#111] leading-none mb-2 tracking-tight">
                150+
              </h3>
              <p className="text-[#333] text-[14px] font-medium tracking-tight">
                Successful Projects Delivered
              </p>
            </div>
          </div>

          {/* Middle Column - Image */}
          <div className="w-full lg:w-[45%]">
            <div className="w-full aspect-[4/4.5] rounded-[32px] overflow-hidden shadow-sm group">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2940&auto=format&fit=crop" 
                alt="Our Team" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          {/* Right Column */}
          <div className="w-full lg:w-[25%] flex flex-col justify-end gap-6">
            
            {/* White Features Card */}
            <div className="bg-white rounded-[32px] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] w-full">
              {/* Pin Icon */}
              <div className="mb-6 text-[#1C2CFF] transform -rotate-45 ml-1">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16 11V5H17C17.5523 5 18 4.55228 18 4C18 3.44772 17.5523 3 17 3H7C6.44772 3 6 3.44772 6 4C6 4.55228 6.44772 5 7 5H8V11L6 14V16H11V21H13V16H18V14L16 11Z" fill="currentColor"/>
                </svg>
              </div>
              
              {/* List */}
              <ul className="flex flex-col gap-4 text-[#111] text-[15px] font-medium tracking-tight">
                <li>Strategic Planning</li>
                <li>Operational Excellence</li>
                <li>Market Expansion</li>
                <li>Risk Management</li>
              </ul>
            </div>

            {/* Blue Button */}
            <button className="bg-[#1C2CFF] hover:bg-[#1522c9] transition-colors w-full rounded-[32px] p-2 pl-8 flex items-center justify-between group shadow-md mt-2">
              <span className="text-white font-medium text-[15px]">Book A Free Call</span>
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center group-hover:scale-105 transition-transform shadow-sm">
                <ArrowUpRight className="w-5 h-5 text-[#1C2CFF]" strokeWidth={2.5} />
              </div>
            </button>
            
          </div>

        </div>
      </div>
    </section>
  );
}
