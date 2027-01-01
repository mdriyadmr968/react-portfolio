"use client";

import React from "react";
import { services } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="border-t border-b border-[#1C1C1A]/10 bg-[#F2F0E8]/60 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#1C1C1A]/12 pb-8">
          <div className="space-y-2.5">
            <div className="font-technical text-xs uppercase tracking-[0.16em] text-[#2B4C7E]">
              02 — How I Can Help
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal tracking-tight text-[#1C1C1A]">
              Built for startups, founders &amp; engineering teams
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-[#4E4C47]">
              Whether you need a full-time remote full-stack engineer or a senior partner to ship a
              complex SaaS, EdTech, or AI product—here is where I deliver the highest leverage.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 border-b border-[#2B4C7E] pb-0.5 font-technical text-xs font-medium text-[#2B4C7E] hover:border-[#1C1C1A] hover:text-[#1C1C1A] transition-colors shrink-0"
          >
            <span>Discuss a role or project</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* 3-Column Quiet Editorial Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.number}
              className="flex flex-col justify-between rounded-lg border border-[#1C1C1A]/10 bg-[#F9F8F4] p-6 sm:p-7 space-y-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between font-technical text-xs">
                  <span className="font-semibold text-[#2B4C7E]">{service.number}</span>
                  <span className="text-[11px] text-[#6B6860]">{service.audience}</span>
                </div>

                <h3 className="font-editorial text-2xl font-normal leading-snug text-[#1C1C1A]">
                  {service.title}
                </h3>

                <p className="text-sm leading-relaxed text-[#4E4C47]">
                  {service.description}
                </p>
              </div>

              <ul className="space-y-2 border-t border-[#1C1C1A]/10 pt-4 text-xs text-[#4E4C47]">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2B4C7E]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
