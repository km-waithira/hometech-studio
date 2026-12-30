import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import AboutSection from "@/components/AboutSection";
import FoundersSection from "@/components/FoundersSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default async function Home() {

  return (
    <main className="bg-[#f8f5f2] text-[#2b2b2b] overflow-hidden">
      <Hero />
      <Stats />
      <Services />
      <Projects />
      <AboutSection />
      <FoundersSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
