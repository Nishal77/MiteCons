import React from 'react';

export default function TrustedByPremium() {
  // Placeholder array mimicking the varied logo styles in your image
  const logos = [
    { id: 1, gradient: "from-indigo-600 to-blue-600", shape: "rounded-md" },
    { id: 2, gradient: "from-orange-500 to-red-500", shape: "rounded-full" },
    { id: 3, gradient: "from-purple-600 to-fuchsia-600", shape: "rounded-xl rounded-tr-sm" },
    { id: 4, gradient: "from-rose-500 to-pink-500", shape: "rounded-sm rotate-45 scale-75" },
    { id: 5, gradient: "from-cyan-500 to-blue-500", shape: "rounded-full" },
  ];

  return (
    <section className="w-full bg-[#F8F9FA] py-14 md:py-20 border-y border-gray-100/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        
        {/* Left Section: Title */}
        <div className="w-full lg:w-auto shrink-0 text-center lg:text-left">
          <h2 className="text-2xl md:text-[28px] text-gray-500 font-medium leading-snug tracking-wide">
            Trusted by <br className="hidden lg:block" /> Leading Companies
          </h2>
        </div>

        {/* Right Section: Logos with CSS Edge Mask */}
        <div 
          className="w-full flex-1 overflow-x-auto lg:overflow-visible hide-scrollbar"
          style={{ 
            // This creates the premium fade effect on the left and right edges
            maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)'
          }}
        >
          <div className="flex items-center justify-between gap-10 min-w-max px-4">
            {logos.map((logo) => (
              <div 
                key={logo.id} 
                className="group flex items-center gap-3 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500 ease-out cursor-pointer"
              >
                {/* Simulated Logo Mark */}
                <div className={`w-8 h-8 bg-gradient-to-br ${logo.gradient} ${logo.shape} shadow-sm group-hover:shadow-md transition-shadow`} />
                
                {/* Simulated Logo Text */}
                <span className="text-xl font-bold text-gray-800 tracking-tighter">
                  Logoipsum
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}