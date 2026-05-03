import { ArrowRight, Play } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen bg-[#F8F9FA] font-sans pt-32 md:pt-40 pb-20 flex flex-col items-center">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-12 md:gap-16">
        {/* Top Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 lg:gap-16 w-full">
          {/* Left Heading */}
          <div className="w-full lg:w-1/2">
            <h1 className="text-[44px] md:text-[56px] lg:text-[72px] font-medium leading-[1.1] text-[#1A1A1A] tracking-[-0.03em]">
              Engineering Expertise You Can Trust
            </h1>
          </div>

          {/* Right Content */}
          <div className="w-full lg:w-[45%] flex flex-col gap-8 lg:pt-4">
            <p className="text-[#6B6B6B] text-[16px] md:text-[17px] leading-[1.6] max-w-[500px]">
              Easily adapt to changes and scale your operations with our
              flexible infrastructure, designed to support your business growth.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button className="bg-[#0D6DFD] hover:bg-[#0b5cda] text-white rounded-full px-7 py-3.5 font-medium text-[15px] transition-all shadow-[0_4px_14px_0_rgba(13,109,253,0.39)] hover:shadow-[0_6px_20px_rgba(13,109,253,0.23)] hover:-translate-y-0.5 flex items-center gap-2">
                Get Started
                <ArrowRight className="w-4 h-4" />
              </button>

              <button className="bg-white hover:bg-blue-50 text-[#0D6DFD] border border-[#D0E2FF] rounded-full px-7 py-3.5 font-medium text-[15px] transition-all flex items-center justify-center">
                Free trial
              </button>
            </div>
          </div>
        </div>

        {/* Center Image Section */}
        <div className="w-full h-[350px] md:h-[450px] lg:h-[480px] rounded-[32px] overflow-hidden relative shadow-sm group">
          <img
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2940&auto=format&fit=crop"
            alt="Colleagues collaborating"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Overlay for slight contrast */}
          <div className="absolute inset-0 bg-black/5 transition-colors group-hover:bg-black/10"></div>

          {/* Play Button */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 md:w-24 md:h-24 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-xl cursor-pointer hover:scale-110 hover:bg-white transition-all duration-300 z-10 border border-white/20">
            <Play className="w-8 h-8 md:w-10 md:h-10 text-[#0D6DFD] fill-[#0D6DFD] ml-2 drop-shadow-sm" />
          </div>
        </div>

        {/* Bottom Stats Section */}
        <div className="w-full bg-white rounded-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 md:p-14">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x-0 md:divide-x divide-gray-100">
            {/* Stat 1 */}
            <div className="flex flex-col items-center justify-center text-center px-4">
              <h3 className="text-[40px] md:text-[52px] font-medium text-[#1A1A1A] tracking-tight leading-none mb-3">
                95%
              </h3>
              <p className="text-[#8B8B8B] text-[13px] md:text-[14px] leading-[1.5] max-w-[140px]">
                Complete customer satisfaction
              </p>
            </div>

            {/* Stat 2 */}
            <div className="flex flex-col items-center justify-center text-center px-4">
              <h3 className="text-[40px] md:text-[52px] font-medium text-[#1A1A1A] tracking-tight leading-none mb-3">
                10+
              </h3>
              <p className="text-[#8B8B8B] text-[13px] md:text-[14px] leading-[1.5] max-w-[140px]">
                Innovation and valuable insight
              </p>
            </div>

            {/* Stat 3 */}
            <div className="flex flex-col items-center justify-center text-center px-4">
              <h3 className="text-[40px] md:text-[52px] font-medium text-[#1A1A1A] tracking-tight leading-none mb-3">
                $10m
              </h3>
              <p className="text-[#8B8B8B] text-[13px] md:text-[14px] leading-[1.5] max-w-[140px]">
                Highly efficient financial strategies
              </p>
            </div>

            {/* Stat 4 */}
            <div className="flex flex-col items-center justify-center text-center px-4">
              <h3 className="text-[40px] md:text-[52px] font-medium text-[#1A1A1A] tracking-tight leading-none mb-3">
                50m
              </h3>
              <p className="text-[#8B8B8B] text-[13px] md:text-[14px] leading-[1.5] max-w-[140px]">
                Users worldwide, providing them with
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
