"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Project } from "@/lib/data";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";
import { GithubIcon } from "./Icons";
import { motion } from "framer-motion";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const [expanded, setExpanded] = useState(index === 0);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="py-10 lg:py-12"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Column: Index + Visual Preview */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between text-xs font-technical">
            <div className="flex items-center gap-3">
              <span className="font-semibold text-[#2B4C7E]">{project.number}</span>
              <span className="text-[#6B6860] uppercase tracking-wider">
                {project.category}
              </span>
            </div>
            <span className="rounded bg-[#F2F0E8] px-2.5 py-1 text-[11px] text-[#4E4C47]">
              {project.originLabel}
            </span>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#1C1C1A]/12 bg-[#F2F0E8]">
            <Image
              src={project.image}
              alt={`${project.title} — ${project.subtitle}`}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-top transition-transform duration-500 ease-out hover:scale-[1.02]"
            />
          </div>

          {/* Outcome Metric Chips */}
          <div className="flex flex-wrap gap-2">
            {project.metrics.map((metric) => (
              <span
                key={metric}
                className="rounded border border-[#2B4C7E]/20 bg-[#EBF0F7] px-2.5 py-1 font-technical text-[11px] font-medium text-[#2B4C7E]"
              >
                {metric}
              </span>
            ))}
          </div>
        </div>

        {/* Right Column: Editorial Case Study Narrative */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-editorial text-2xl sm:text-3xl font-normal tracking-tight text-[#1C1C1A]">
                {project.title}
              </h3>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-technical text-xs text-[#6B6860] hover:text-[#2B4C7E] transition-colors"
                >
                  {new URL(project.liveUrl).hostname.replace("www.", "")} ↗
                </a>
              )}
            </div>

            <p className="font-technical text-xs text-[#6B6860]">{project.subtitle}</p>

            <p className="text-sm sm:text-base leading-relaxed text-[#4E4C47]">
              {project.description}
            </p>

            {project.architectureNote && (
              <div className="border-l-2 border-[#2B4C7E] bg-[#F2F0E8]/70 px-4 py-3 text-xs sm:text-sm leading-relaxed text-[#1C1C1A]">
                <span className="font-technical text-[11px] uppercase tracking-wider text-[#2B4C7E] block mb-1">
                  Key Architecture Decision
                </span>
                {project.architectureNote}
              </div>
            )}
          </div>

          {/* Expandable Engineering Highlights */}
          <div className="border-t border-[#1C1C1A]/10 pt-4">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-2 font-technical text-xs font-medium text-[#1C1C1A] hover:text-[#2B4C7E] transition-colors cursor-pointer"
            >
              <span>
                {expanded ? "Hide engineering highlights" : "Read engineering highlights"}
              </span>
              {expanded ? (
                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>

            {expanded && (
              <ul className="mt-3.5 space-y-2.5 text-xs sm:text-sm leading-relaxed text-[#4E4C47]">
                {project.highlights.map((item, hIdx) => (
                  <li key={hIdx} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2B4C7E]/70" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Stack & Action Links */}
          <div className="space-y-5 pt-2">
            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-[#1C1C1A]/10 bg-white px-2.5 py-1 font-technical text-[11px] text-[#4E4C47]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#1C1C1A] px-4 py-2 text-xs font-medium text-[#F9F8F4] transition-colors hover:bg-[#2B4C7E]"
                >
                  <span>Visit Live Product</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#1C1C1A]/18 bg-white px-4 py-2 text-xs font-medium text-[#1C1C1A] transition-colors hover:border-[#2B4C7E] hover:text-[#2B4C7E]"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>Source Code</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
