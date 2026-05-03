import { Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    quote: 'miteCons delivered our ₹80 Cr industrial facility 3 weeks ahead of schedule. Their structural team caught a foundation issue in design review that could have cost us crores on-site.',
    author: 'Vikram Mallya',
    title: 'MD, Mallya Steel Works',
    rating: 5,
  },
  {
    quote: 'The environmental clearance process felt daunting, but their consultants handled every submission flawlessly. We got our NOC in record time.',
    author: 'Divya Srinivasan',
    title: 'Director, GreenBuild Infra',
    rating: 5,
  },
  {
    quote: 'Transparent reporting, honest timelines, zero surprises. That\'s rare in construction consulting. miteCons has earned our repeat business.',
    author: 'Kiran Bhat',
    title: 'CEO, Coastal Developers',
    rating: 5,
  },
];

function Stars({ count }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-[#FFB800] text-[#FFB800]" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="w-full bg-[#F5F6F5] py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        <div className="mb-16 md:mb-20">
          <p className="text-[#1C2CFF] text-[13px] font-semibold tracking-[0.15em] uppercase mb-4">Client Stories</p>
          <h2 className="text-[36px] md:text-[52px] lg:text-[64px] font-medium leading-[1.05] text-[#111] tracking-[-0.03em] max-w-[700px]">
            What our clients <span className="font-serif italic font-light">say</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map(({ quote, author, title, rating }) => (
            <div
              key={author}
              className="bg-white rounded-[32px] p-8 md:p-10 flex flex-col gap-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
            >
              <Stars count={rating} />
              <p className="text-[#333] text-[16px] leading-[1.7] flex-1">"{quote}"</p>
              <div className="border-t border-gray-100 pt-6">
                <p className="text-[#111] font-semibold text-[15px]">{author}</p>
                <p className="text-[#888] text-[13px] mt-1">{title}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
