import { useEffect } from "react";
import HeroSection from "../components/sections/HeroSection";
import MarqueeSection from "../components/sections/MarqueeSection";
import SelectedWork from "../components/sections/SelectedWork";
import ServicesSection from "../components/sections/ServicesSection";
import ReelsSection from "../components/sections/ReelsSection";
import WhySection from "../components/sections/WhySection";
import AboutSection from "../components/sections/AboutSection";
import ClientsSection from "../components/sections/ClientsSection";
import ContactCTA from "../components/sections/ContactCTA";
import { useScrollReveal } from "../hooks/useScrollReveal";

const MARQUEE_ITEMS = [
  "Social Media Management",
  "Meta Ads",
  "Content Creation",
  "Election Campaigns",
  "Brand Strategy",
  "Website Development",
  "Logo Design",
  "Video Production",
  "Digital Marketing",
  "Performance Marketing",
  "Instagram Growth",
  "YouTube Strategy",
];

export default function HomePage() {
  useScrollReveal(".reveal");

  useEffect(() => {
    document.title = "Swastidigital – Digital Marketing Agency Nagpur";
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      <HeroSection />

      {/* Capability ticker */}
      <div className="border-y border-white/[0.06] bg-white/[0.012]">
        <MarqueeSection items={MARQUEE_ITEMS} speed="normal" />
      </div>

      <SelectedWork />

      {/* Accent ticker */}
      <div className="border-y border-white/[0.06] bg-accent/[0.025]">
        <MarqueeSection
          items={["Strategy", "Content", "Ads", "Design", "Growth", "Impact", "Results", "Reach", "Brand", "Digital"]}
          speed="fast"
          reverse
          accent
        />
      </div>

      <ServicesSection />
      <ClientsSection />
      <ReelsSection />
      <WhySection />
      <AboutSection />
      <ContactCTA />
    </main>
  );
}
