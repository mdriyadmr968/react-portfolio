"use client";

import React from "react";
import { skillCategories } from "@/lib/data";

export default function SkillsSection() {
  return (
    <section
      id="capabilities"
      className="border-t border-b border-[#1C1C1A]/10 bg-[#F2F0E8]/50 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="border-b border-[#1C1C1A]/12 pb-8 space-y-2.5">
          <div className="font-technical text-xs uppercase tracking-[0.16em] text-[#2B4C7E]">
            04 — Technical Stack
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl font-normal tracking-tight text-[#1C1C1A]">
            Core tools &amp; engineering capabilities
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-[#4E4C47]">
            A focused, production-tested stack spanning multi-tenant PostgreSQL architectures,
            modern React/Next.js frontends, payment integrations, and grounded AI workflows.
          </p>
        </div>

        {/* Clean 2x2 Editorial Matrix */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.code}
              className="rounded-lg border border-[#1C1C1A]/10 bg-[#F9F8F4] p-6 sm:p-7 space-y-5"
            >
              <div className="space-y-1.5 border-b border-[#1C1C1A]/10 pb-4">
                <div className="flex items-center justify-between">
                  <span className="font-technical text-xs font-semibold text-[#2B4C7E]">
                    {category.code}
                  </span>
                  <span className="font-technical text-[11px] text-[#6B6860]">
                    {category.skills.length} items
                  </span>
                </div>
                <h3 className="font-editorial text-2xl font-normal text-[#1C1C1A]">
                  {category.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#6B6860]">
                  {category.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded border border-[#1C1C1A]/12 bg-white px-3 py-1.5 font-technical text-xs text-[#1C1C1A] transition-colors hover:border-[#2B4C7E] hover:text-[#2B4C7E]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
