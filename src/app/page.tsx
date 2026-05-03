import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import AccreditationBar from '@/components/AccreditationBar';
import About from '@/components/About';
import Services from '@/components/Services';
import ImpactNumbers from '@/components/ImpactNumbers';
import WhyMitecons from '@/components/WhyMitecons';
import Process from '@/components/Process';
import Projects from '@/components/Projects';
import Team from '@/components/Team';
import Testimonials from '@/components/Testimonials';
import Internships from '@/components/Internships';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="relative w-full overflow-hidden font-sans bg-[#F8F9FA]">
      <Navbar />
      <Hero />
      <AccreditationBar />
      <About />
      <Services />
      <ImpactNumbers />
      <WhyMitecons />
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
