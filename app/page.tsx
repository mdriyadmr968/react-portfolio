import React from "react";
import Hero from "@/components/Hero";
import ProjectsSection from "@/components/ProjectsSection";
import ServicesSection from "@/components/ServicesSection";
import ExperienceSection from "@/components/ExperienceSection";
import SkillsSection from "@/components/SkillsSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#F9F8F4] text-[#1C1C1A]">
      {/* 00 — Hero & Proof Strip */}
      <Hero />

      {/* 01 — Selected Works / Outcome-First Case Studies */}
      <ProjectsSection />

      {/* 02 — How I Can Help / Services & Engagement (Clients + Founders) */}
      <ServicesSection />

      {/* 03 — Experience, Education & Research */}
      <ExperienceSection />

      {/* 04 — Technical Stack & Capabilities */}
      <SkillsSection />

      {/* 05 — Direct Contact & Collaboration */}
      <ContactSection />
    </div>
  );
}
