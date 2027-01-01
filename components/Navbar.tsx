"use client";

import React, { useState, useEffect } from "react";
import { siteConfig } from "@/lib/data";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Works", href: "#works" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Stack", href: "#capabilities" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
      const sections = ["hero", "works", "services", "experience", "capabilities", "contact"];
      const scrollPos = window.scrollY + 180;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-[#F9F8F4]/92 backdrop-blur-md border-b border-[#1C1C1A]/10 py-3.5"
          : "bg-[#F9F8F4]/70 backdrop-blur-sm border-b border-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 lg:px-10">
        {/* Identity Wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#hero");
          }}
          className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-[#2B4C7E]"
        >
          <span className="font-technical text-xs font-semibold tracking-[0.14em] uppercase text-[#1C1C1A] transition-colors group-hover:text-[#2B4C7E]">
            {siteConfig.shortName}
          </span>
          <span className="hidden sm:inline-block h-3 w-px bg-[#1C1C1A]/20" aria-hidden="true" />
          <span className="hidden sm:inline-block font-technical text-[11px] text-[#6B6860]">
            Chattogram
          </span>
        </a>

        {/* Primary Desktop Navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-7">
            {navLinks.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className={`relative py-1 text-xs tracking-wide transition-colors duration-200 ${
                      isActive
                        ? "text-[#1C1C1A] font-medium"
                        : "text-[#6B6860] hover:text-[#1C1C1A]"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 right-0 h-px bg-[#2B4C7E]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href={siteConfig.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border-b border-[#2B4C7E] pb-0.5 font-technical text-xs font-medium text-[#2B4C7E] transition-colors hover:border-[#1C1C1A] hover:text-[#1C1C1A]"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#1C1C1A]/15 text-[#1C1C1A] hover:bg-[#F2F0E8]"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#1C1C1A]/12 bg-[#F9F8F4] px-6 py-6">
          <nav aria-label="Mobile" className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="border-b border-[#1C1C1A]/8 pb-2.5 text-sm text-[#1C1C1A] hover:text-[#2B4C7E]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#1C1C1A] px-4 py-2.5 text-xs font-medium text-[#F9F8F4]"
              >
                <span>Download Resume</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#1C1C1A]/20 px-4 py-2.5 text-xs font-medium text-[#1C1C1A]"
              >
                <span>Email Me</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
