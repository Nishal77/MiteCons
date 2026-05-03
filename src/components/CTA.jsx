import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section id="contact" className="w-full bg-[#1C2CFF] py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center text-center">

        <p className="text-white/60 text-[13px] font-semibold tracking-[0.15em] uppercase mb-6">Ready to Build?</p>

        <h2 className="text-[40px] md:text-[64px] lg:text-[80px] font-medium leading-[1.0] text-white tracking-[-0.04em] max-w-[900px] mb-8">
          Let's engineer your next{' '}
          <span className="font-serif italic font-light">breakthrough</span>
        </h2>

        <p className="text-white/70 text-[17px] leading-[1.6] max-w-[560px] mb-12">
          Book a free 30-minute consultation with our lead engineer. No commitment, no jargon — just honest advice on your project.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="mailto:hello@mitecons.in"
            className="bg-white hover:bg-gray-50 text-[#1C2CFF] rounded-full px-8 py-4 font-semibold text-[15px] transition-all flex items-center gap-2 shadow-lg hover:-translate-y-0.5"
          >
            Book Free Consultation <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="tel:+919876543210"
            className="border border-white/30 hover:border-white/60 text-white rounded-full px-8 py-4 font-medium text-[15px] transition-all"
          >
            Call +91 98765 43210
          </a>
        </div>

        <p className="text-white/40 text-[13px] mt-10">
          Typically respond within 4 business hours.
        </p>

      </div>
    </section>
  );
}
