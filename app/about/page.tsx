"use client";

import HeroSection from "@/components/about/hero-section";
import StorySection from "@/components/about/story-section";
import TeamSection from "@/components/about/team-section";
import ProcessSection from "@/components/sections/process-section";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <StorySection />
      <TeamSection />
      <ProcessSection />
    </div>
  );
}