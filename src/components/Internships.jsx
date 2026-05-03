import { ArrowUpRight, Calendar, MapPin, Briefcase } from 'lucide-react';

const OPENINGS = [
  {
    role: 'Structural Engineering Intern',
    duration: '3 months',
    location: 'Mangaluru (On-site)',
    type: 'Full-time internship',
    description: 'Assist senior engineers in structural analysis, AutoCAD drafting, and site supervision on live projects.',
  },
  {
    role: 'Civil Site Engineer Intern',
    duration: '6 months',
    location: 'Udupi / Bengaluru',
    type: 'Full-time internship',
    description: 'Field-based role covering quantity surveying, contractor coordination, and progress reporting.',
  },
  {
    role: 'MEP Design Intern',
    duration: '3 months',
    location: 'Bengaluru (Hybrid)',
    type: 'Part-time / Full-time',
    description: 'Work on HVAC, electrical single-line diagrams, and plumbing layouts under senior MEP engineers.',
  },
];

export default function Internships() {
  return (
    <section id="internships" className="w-full bg-white py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">

          {/* Left */}
          <div className="w-full lg:w-[40%] lg:sticky lg:top-32">
            <p className="text-[#1C2CFF] text-[13px] font-semibold tracking-[0.15em] uppercase mb-6">Join Us</p>
            <h2 className="text-[36px] md:text-[48px] lg:text-[56px] font-medium leading-[1.1] text-[#111] tracking-[-0.03em] mb-6">
              Launch your <span className="font-serif italic font-light">engineering career</span>
            </h2>
            <p className="text-[#666] text-[15px] leading-[1.7] max-w-[400px] mb-10">
              Our internship programme gives final-year and recent engineering graduates real site exposure, mentorship from licensed professionals, and a path to full-time roles.
            </p>
            <a
              href="mailto:careers@mitecons.in"
              className="inline-flex items-center gap-3 bg-[#1C2CFF] hover:bg-[#1522c9] transition-colors text-white rounded-full px-8 py-4 font-medium text-[15px]"
            >
              Apply Now <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Right */}
          <div className="w-full lg:w-[60%] flex flex-col gap-4">
            {OPENINGS.map(({ role, duration, location, type, description }) => (
              <div
                key={role}
                className="group border border-gray-100 hover:border-[#1C2CFF]/30 rounded-[24px] p-8 bg-[#F8F9FA] hover:bg-white transition-all shadow-[0_2px_12px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.07)] cursor-pointer"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-[18px] font-semibold text-[#111] tracking-tight">{role}</h3>
                  <ArrowUpRight className="w-5 h-5 text-gray-300 group-hover:text-[#1C2CFF] transition-colors flex-shrink-0 mt-0.5" />
                </div>
                <p className="text-[#777] text-[14px] leading-[1.6] mt-3 mb-6">{description}</p>
                <div className="flex flex-wrap gap-4 text-[13px] text-[#555] font-medium">
                  <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-[#1C2CFF]" />{duration}</span>
                  <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-[#1C2CFF]" />{location}</span>
                  <span className="flex items-center gap-1.5"><Briefcase className="w-3.5 h-3.5 text-[#1C2CFF]" />{type}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
