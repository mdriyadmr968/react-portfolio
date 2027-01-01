"use client";

import React, { useState } from "react";
import { experiences } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";

type ExpFilter = "all" | "work" | "education";

export default function ExperienceSection() {
  const [activeTab, setActiveTab] = useState<ExpFilter>("all");

  const filteredItems =
    activeTab === "all"
      ? experiences
      : experiences.filter((item) => item.type === activeTab);

  return (
    <section id="experience" className="py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#1C1C1A]/12 pb-8">
          <div className="space-y-2.5">
            <div className="font-technical text-xs uppercase tracking-[0.16em] text-[#2B4C7E]">
              03 — Experience &amp; Education
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal tracking-tight text-[#1C1C1A]">
              Engineering tenure &amp; foundations
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-[#4E4C47]">
              3+ years shipping production software across enterprise multi-tenant SaaS, remote
              fintech teams, and computer science research.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter experience timeline"
            className="flex items-center gap-2"
          >
            {(["all", "work", "education"] as const).map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  aria-pressed={isActive}
                  className={`rounded-md px-3.5 py-2 font-technical text-xs capitalize transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#1C1C1A] text-[#F9F8F4]"
                      : "border border-[#1C1C1A]/14 bg-white text-[#4E4C47] hover:border-[#2B4C7E] hover:text-[#2B4C7E]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Rule-Divided Ledger */}
        <div className="divide-y divide-[#1C1C1A]/12 border-b border-[#1C1C1A]/12">
          {filteredItems.map((item) => (
            <article key={item.id} className="py-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                {/* Left Column: Period & Location */}
                <div className="lg:col-span-3 space-y-2">
                  <div className="font-technical text-xs font-medium text-[#2B4C7E]">
                    {item.period}
                  </div>
                  <div className="text-xs text-[#6B6860]">{item.location}</div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="rounded bg-[#F2F0E8] px-2.5 py-0.5 font-technical text-[11px] text-[#4E4C47]">
                      {item.badge}
                    </span>
                    {item.workMode && (
                      <span className="rounded border border-[#2B4C7E]/20 bg-[#EBF0F7] px-2.5 py-0.5 font-technical text-[11px] text-[#2B4C7E]">
                        {item.workMode}
                      </span>
                    )}
                  </div>
                </div>

                {/* Middle Column: Role & Organization */}
                <div className="lg:col-span-3 space-y-1">
                  <h3 className="font-editorial text-2xl font-normal leading-snug text-[#1C1C1A]">
                    {item.role}
                  </h3>
                  <p className="text-sm font-medium text-[#4E4C47]">{item.company}</p>
                  {item.link && (
                    <a
                      href={item.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 border-b border-[#2B4C7E]/50 pb-0.5 font-technical text-xs text-[#2B4C7E] hover:border-[#2B4C7E]"
                    >
                      <span>{item.link.label}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>

                {/* Right Column: Summary, Highlights & Tech */}
                <div className="lg:col-span-6 space-y-4">
                  <p className="text-sm leading-relaxed text-[#4E4C47]">{item.summary}</p>

                  {item.highlights.length > 0 && (
                    <ul className="space-y-2.5 border-l border-[#1C1C1A]/12 pl-4 text-xs sm:text-sm leading-relaxed text-[#4E4C47]">
                      {item.highlights.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2B4C7E]/70"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.technologies && item.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-[#1C1C1A]/10 bg-white px-2.5 py-0.5 font-technical text-[11px] text-[#6B6860]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
