"use client";

import React, { useState } from "react";
import { siteConfig } from "@/lib/data";
import { ArrowDown, ArrowUpRight, Check, Copy, FileDown } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteConfig.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="hero" className="relative pt-32 pb-20 lg:pt-44 lg:pb-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-10"
        >
          {/* Primary Editorial Headline */}
          <div className="max-w-4xl space-y-6">
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.75rem] font-normal leading-[1.12] tracking-tight text-[#1C1C1A]">
              Calm, durable software for{" "}
              <em className="italic text-[#2B4C7E]">multi-tenant enterprise</em>{" "}
              &amp; intelligent systems.
            </h1>

            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#4E4C47]">
              {siteConfig.heroSummary}
            </p>
            <p className="max-w-2xl text-sm leading-relaxed text-[#6B6860]">
              {siteConfig.currentRoleNote}
            </p>
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href="#works"
              className="inline-flex items-center gap-2.5 rounded-md bg-[#1C1C1A] px-5 py-3 text-xs font-medium tracking-wide text-[#F9F8F4] transition-colors hover:bg-[#2B4C7E]"
            >
              <span>Explore Selected Works</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={siteConfig.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[#1C1C1A]/20 bg-white px-5 py-3 text-xs font-medium tracking-wide text-[#1C1C1A] transition-colors hover:border-[#2B4C7E] hover:text-[#2B4C7E]"
            >
              <FileDown className="h-3.5 w-3.5 text-[#2B4C7E]" aria-hidden="true" />
              <span>Download Resume (PDF)</span>
            </a>

            <a
              href={siteConfig.upworkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border-b border-[#1C1C1A]/25 pb-0.5 text-xs font-medium text-[#1C1C1A] transition-colors hover:border-[#2B4C7E] hover:text-[#2B4C7E]"
            >
              <span>Hire on Upwork</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 font-technical text-xs text-[#6B6860] transition-colors hover:text-[#1C1C1A] cursor-pointer"
              aria-label="Copy email address"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#2D6A4F]" aria-hidden="true" />
                  <span className="text-[#2D6A4F]">Email copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{siteConfig.email}</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
