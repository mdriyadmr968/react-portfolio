"use client";

import React, { useState } from "react";
import { siteConfig } from "@/lib/data";
import { ArrowUpRight, Check, Copy, FileDown, Mail, MapPin, Phone } from "lucide-react";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(siteConfig.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="contact" className="py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="rounded-xl border border-[#1C1C1A]/12 bg-white p-8 sm:p-12 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Narrative & CTAs */}
            <div className="lg:col-span-7 space-y-6">
              <div className="font-technical text-xs uppercase tracking-[0.16em] text-[#2B4C7E]">
                05 — Start a Conversation
              </div>

              <h2 className="font-editorial text-3xl sm:text-5xl font-normal leading-[1.12] tracking-tight text-[#1C1C1A]">
                Let&apos;s build something{" "}
                <em className="italic text-[#2B4C7E]">dependable</em> together.
              </h2>

              <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[#4E4C47]">
                {siteConfig.availabilityDetail} Reach out directly for full-time remote engineering
                interviews, founding-engineer roles, or scoped SaaS &amp; AI client engagements.
              </p>

              {/* Primary Action Row */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`mailto:${siteConfig.email}?subject=Engineering%20Role%20or%20Project%20Inquiry`}
                  className="inline-flex items-center gap-2 rounded-md bg-[#1C1C1A] px-5 py-3 text-xs font-medium tracking-wide text-[#F9F8F4] transition-colors hover:bg-[#2B4C7E]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Send an Email</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 rounded-md border border-[#1C1C1A]/20 bg-[#F9F8F4] px-4 py-3 font-technical text-xs text-[#1C1C1A] transition-colors hover:border-[#2B4C7E] hover:text-[#2B4C7E] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#2D6A4F]" aria-hidden="true" />
                      <span className="text-[#2D6A4F]">Copied {siteConfig.email}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Quick-Reference Details Card */}
            <div className="lg:col-span-5 rounded-lg border border-[#1C1C1A]/10 bg-[#F9F8F4] p-6 space-y-4 text-xs">
              <div className="font-technical text-[11px] uppercase tracking-widest text-[#6B6860] border-b border-[#1C1C1A]/10 pb-3">
                Direct Details &amp; Profiles
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Mail className="h-4 w-4 text-[#2B4C7E] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-technical text-[11px] text-[#6B6860]">Email</div>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="font-medium text-[#1C1C1A] hover:text-[#2B4C7E]"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-4 w-4 text-[#2B4C7E] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-technical text-[11px] text-[#6B6860]">Phone / WhatsApp</div>
                    <div className="font-medium text-[#1C1C1A]">{siteConfig.phone}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-[#2B4C7E] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-technical text-[11px] text-[#6B6860]">Location &amp; Mode</div>
                    <div className="font-medium text-[#1C1C1A]">
                      {siteConfig.location} ({siteConfig.timezone}) · Remote Worldwide
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#1C1C1A]/10 pt-4 flex flex-wrap gap-3 font-technical text-xs">
                <a
                  href={siteConfig.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#2B4C7E] font-medium hover:underline"
                >
                  <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Resume PDF</span>
                </a>
                <span className="text-[#1C1C1A]/20" aria-hidden="true">·</span>
                <a
                  href={siteConfig.upworkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#1C1C1A] hover:text-[#2B4C7E]"
                >
                  <span>Upwork</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
                <span className="text-[#1C1C1A]/20" aria-hidden="true">·</span>
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#1C1C1A] hover:text-[#2B4C7E]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
                <span className="text-[#1C1C1A]/20" aria-hidden="true">·</span>
                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#1C1C1A] hover:text-[#2B4C7E]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
