"use client";

import React, { useState } from "react";
import { projects } from "@/lib/data";
import ProjectCard from "./ProjectCard";

type FilterType = "all" | "saas" | "ai" | "fintech";

const filterTabs: { id: FilterType; label: string }[] = [
  { id: "all", label: "All Works (5)" },
  { id: "saas", label: "SaaS & EdTech" },
  { id: "ai", label: "Applied AI" },
  { id: "fintech", label: "FinTech & Security" },
];

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.filterGroup === activeFilter);

  return (
    <section id="works" className="py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#1C1C1A]/12 pb-8">
          <div className="space-y-2.5">
            <div className="font-technical text-xs uppercase tracking-[0.16em] text-[#2B4C7E]">
              01 — Selected Works
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal tracking-tight text-[#1C1C1A]">
              Production systems &amp; case studies
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-[#4E4C47]">
              Enterprise SaaS ERPs, full-stack EdTech platforms, and applied AI systems built for
              reliability, speed, and measurable business outcomes.
            </p>
          </div>

          {/* Quiet Filter Tabs */}
          <div
            role="group"
            aria-label="Filter projects by domain"
            className="flex flex-wrap items-center gap-2"
          >
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  aria-pressed={isActive}
                  className={`rounded-md px-3.5 py-2 font-technical text-xs transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#1C1C1A] text-[#F9F8F4]"
                      : "border border-[#1C1C1A]/14 bg-white text-[#4E4C47] hover:border-[#2B4C7E] hover:text-[#2B4C7E]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects List — Unhurried Editorial Case Studies */}
        <div className="mt-10 divide-y divide-[#1C1C1A]/12 border-b border-[#1C1C1A]/12">
          {filteredProjects.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
