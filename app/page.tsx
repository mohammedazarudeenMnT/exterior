"use client";

import AnimatedSections from "@/components/ui/animated-sections";
import { CompareSlide } from "@/components/compare-slide";
import AboutSection from "@/components/sections/about-section";
import ServicesSection from "@/components/sections/services-section";
import ProcessSection from "@/components/sections/process-section";
import TestimonialsSection from "@/components/sections/testimonials-section";
import FaqSection from "@/components/sections/faq-section";
import ContactSection from "@/components/sections/contact-section";
import PortfolioSection from "@/components/sections/portfolio-section";

export default function Home() {
  const facadeSections = [
    {
      img: "/assets/images/hero/before/342386-BEFORE-copy-2_107426732c0.jpg",
      customContent: (
        <CompareSlide
          title="Premium ACP Cladding Solutions"
          subtitle="Transform your building's exterior"
          firstImage="/assets/images/hero/before/342386-BEFORE-copy-2_107426732c0.jpg"
          secondImage="/assets/images/hero/after/342386-ColonnadeGray-SteelGray-IronOre-A-copy.jpg"
        />
      ),
    },
    {
      img: "/assets/images/hero/before/352345-BEFORE-copy.png-revised-1_107421980fb.jpg",
      customContent: (
        <CompareSlide
          title="Modern Architectural Facades"
          subtitle="Contemporary design meets functionality"
          firstImage="/assets/images/hero/before/352345-BEFORE-copy.png-revised-1_107421980fb.jpg"
          secondImage="/assets/images/hero/after/352345-a_limewashbrickwhite_mountetna_tricornblack_entrance_wall_pavers_modern_woodsoffit_clopay-copy-1_1074228b954.jpg"
        />
      ),
    },
    {
      img: "/assets/images/hero/before/398715-BEFORE-FRONT-2.jpg",
      customContent: (
        <CompareSlide
          title="Complete Exterior Transformations"
          subtitle="From concept to completion"
          firstImage="/assets/images/hero/before/398715-BEFORE-FRONT-2.jpg"
          secondImage="/assets/images/hero/after/398715-front-DesertTwillight-upp-1.png"
        />
      ),
    },
    {
      img: "/assets/images/hero/before/435111-BEFORE-copy.jpg",
      customContent: (
        <CompareSlide
          title="Expert Design & Installation"
          subtitle="Professional craftsmanship guaranteed"
          firstImage="/assets/images/hero/before/435111-BEFORE-copy.jpg"
          secondImage="/assets/images/hero/after/435111-AFTER-Foster-PureWhite-WoodTech-A1-copy.jpg"
        />
      ),
    },
  ];

  return (
    <div className="relative">
      <div className="h-screen w-screen fixed top-0 left-0 z-0">
        <AnimatedSections sections={facadeSections} />
      </div>
      <div className="relative z-10 pointer-events-none">
        <div className="h-screen pointer-events-none" />
      </div>
      <div className="relative z-10 bg-white">
        <AboutSection />
        <ServicesSection />
        <ProcessSection />
        <PortfolioSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </div>
    </div>
  );
}
