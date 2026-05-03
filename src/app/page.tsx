import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhatWeDeliver from "@/components/WhatWeDeliver";
import StatsBar from "@/components/StatsBar";
import MiteconsAdvantage from "@/components/MiteconsAdvantage";
import Services from "@/components/Services";
import ImpactNumbers from "@/components/ImpactNumbers";
import WhyMitecons from "@/components/WhyMitecons";
import Process from "@/components/Process";
import Projects from "@/components/Projects";
import Team from "@/components/Team";
import Testimonials from "@/components/Testimonials";
import Internships from "@/components/Internships";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative w-full overflow-hidden font-sans bg-[#F8F9FA]">
      <Navbar />
      <Hero />
      <WhyMitecons />

      <WhatWeDeliver />
      <StatsBar />
      <MiteconsAdvantage />
      <Services />
      <ImpactNumbers />

      <Process />
      <Projects />
      <Team />
      <Testimonials />
      <Internships />
      <CTA />
      <Footer />
    </main>
  );
}
