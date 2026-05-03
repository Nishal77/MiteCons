import Link from 'next/link';

const LINKS = {
  Company: ['About', 'Team', 'Careers', 'News'],
  Services: ['Structural Engineering', 'Civil Infrastructure', 'MEP Design', 'Environmental Consulting'],
  Projects: ['Industrial', 'Commercial', 'Residential', 'Infrastructure'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Compliance'],
};

export default function Footer() {
  return (
    <footer className="w-full bg-[#111] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* Top */}
        <div className="flex flex-col lg:flex-row gap-16 mb-20 border-b border-white/10 pb-16">

          {/* Brand */}
          <div className="w-full lg:w-[35%] flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <rect x="2" y="2" width="10" height="10" fill="white" />
                <rect x="12" y="12" width="10" height="10" fill="white" />
              </svg>
              <span className="text-[22px] font-semibold tracking-tight">miteCons</span>
            </div>
            <p className="text-white/50 text-[14px] leading-[1.7] max-w-[300px]">
              Engineering expertise you can trust. Delivering precision construction consulting since 2016.
            </p>
            <div className="flex flex-col gap-1 text-[14px]">
              <a href="mailto:hello@mitecons.in" className="text-white/60 hover:text-white transition-colors">
                hello@mitecons.in
              </a>
              <a href="tel:+919876543210" className="text-white/60 hover:text-white transition-colors">
                +91 98765 43210
              </a>
              <p className="text-white/40 text-[13px] mt-1">Mangaluru, Karnataka 575001</p>
            </div>
          </div>

          {/* Link columns */}
          <div className="w-full lg:w-[65%] grid grid-cols-2 md:grid-cols-4 gap-10">
            {Object.entries(LINKS).map(([group, items]) => (
              <div key={group}>
                <p className="text-[12px] font-semibold text-white/40 uppercase tracking-[0.12em] mb-5">{group}</p>
                <ul className="flex flex-col gap-3">
                  {items.map((item) => (
                    <li key={item}>
                      <a href="#" className="text-white/60 hover:text-white text-[14px] transition-colors leading-tight">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-[13px]">© 2024 miteCons Engineering Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-6">
            {['LinkedIn', 'Twitter', 'Instagram'].map((s) => (
              <a key={s} href="#" className="text-white/30 hover:text-white text-[13px] transition-colors">
                {s}
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}
