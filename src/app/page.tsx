import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhatWeDeliver from "@/components/WhatWeDeliver";
import Sectors from "@/components/Sectors";
import StatsBar from "@/components/StatsBar";
import MiteconsAdvantage from "@/components/MiteconsAdvantage";
import WhyMitecons from "@/components/WhyMitecons";
import Methodology from "@/components/Methodology";
import Portfolio from "@/components/Portfolio";
import MiteconsTestimonials from "@/components/MiteconsTestimonials";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative w-full overflow-x-clip font-sans bg-[#F8F9FA]">
      <Navbar />
      <Hero />
      <WhyMitecons />

      <WhatWeDeliver />
      <Sectors />
      <StatsBar />
      <MiteconsAdvantage />
      <Methodology />
      <Portfolio />
      <MiteconsTestimonials />
      <ContactForm />
      <Footer />
    </main>
  );
}
