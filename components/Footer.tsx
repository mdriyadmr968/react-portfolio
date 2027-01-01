"use client";

import React, { useEffect, useState } from "react";
import { siteConfig } from "@/lib/data";
import { ArrowUp, Clock } from "lucide-react";
import { GithubIcon, LinkedinIcon, DiscordIcon, TwitterIcon } from "./Icons";

export default function Footer() {
  const [timeString, setTimeString] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeString(
        now.toLocaleTimeString("en-US", {
          timeZone: "Asia/Dhaka",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 15000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialLinks = [
    { label: "GitHub", href: siteConfig.socials.github, icon: GithubIcon },
    { label: "LinkedIn", href: siteConfig.socials.linkedin, icon: LinkedinIcon },
    { label: "Discord", href: siteConfig.socials.discord, icon: DiscordIcon },
    { label: "Twitter", href: siteConfig.socials.twitter, icon: TwitterIcon },
  ];

  return (
    <footer className="border-t border-[#1C1C1A]/12 bg-[#F2F0E8]/70 pt-14 pb-10">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#1C1C1A]/10">
          {/* Identity */}
          <div className="md:col-span-5 space-y-2.5">
            <div className="font-editorial text-xl text-[#1C1C1A]">{siteConfig.name}</div>
            <p className="text-xs leading-relaxed text-[#4E4C47] max-w-sm">
              Full-Stack Software Engineer building multi-tenant SaaS ERPs, EdTech platforms, and
              applied AI products.
            </p>
          </div>

          {/* Local Time */}
          <div className="md:col-span-3 space-y-1.5 font-technical">
            <div className="text-[11px] uppercase tracking-wider text-[#6B6860]">
              Chattogram · {siteConfig.timezone}
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#1C1C1A]">
              <Clock className="h-3.5 w-3.5 text-[#2B4C7E]" aria-hidden="true" />
              <span>{timeString || "--:--"} BST</span>
            </div>
            <div className="text-[11px] text-[#6B6860]">Remote Worldwide · Async-friendly</div>
          </div>

          {/* Socials */}
          <div className="md:col-span-4 space-y-2.5">
            <div className="font-technical text-[11px] uppercase tracking-wider text-[#6B6860]">
              Profiles
            </div>
            <div className="flex flex-wrap gap-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#1C1C1A]/12 bg-[#F9F8F4] px-3 py-1.5 font-technical text-xs text-[#4E4C47] transition-colors hover:border-[#2B4C7E] hover:text-[#2B4C7E]"
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{social.label}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Top Button */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-technical text-xs text-[#6B6860]">
          <div>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</div>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[#4E4C47] hover:text-[#2B4C7E] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
