import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import WhyChooseUs from "@/components/WhyChooseUs";
import Projects from "@/components/Projects";
import GlobalCoverage from "@/components/GlobalCoverage";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <HowItWorks />
      <WhyChooseUs />
      <Projects />
      <GlobalCoverage />
      <ContactSection />
    </>
  );
}
