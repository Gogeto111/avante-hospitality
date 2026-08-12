"use client";

import { ArrowRight, ExternalLink } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";
import { PROJECTS } from "@/lib/utils";
import Link from "next/link";

const gradients = [
  "from-avante-500/10 via-navy-800/50 to-navy-900",
  "from-blue-500/10 via-navy-800/50 to-navy-900",
  "from-emerald-500/10 via-navy-800/50 to-navy-900",
  "from-purple-500/10 via-navy-800/50 to-navy-900",
];

const iconElements = [
  // WiFi icon
  <svg key="wifi" viewBox="0 0 48 48" className="w-12 h-12 text-avante-400/40"><path fill="currentColor" d="M24 36c-2.2 0-4 1.8-4 4s1.8 4 4 4 4-1.8 4-4-1.8-4-4-4zm-12.7-8.5c3.2-3.2 7.4-4.9 11.8-4.9h1.8c4.5 0 8.7 1.7 11.8 4.9l-2.8 2.8c-2.4-2.4-5.6-3.7-9-3.7h-1.8c-3.4 0-6.6 1.3-9 3.7l-2.8-2.8zm-5.7-5.7c4.7-4.7 10.9-7.3 17.3-7.3h2.8c6.4 0 12.6 2.6 17.3 7.3l-2.8 2.8C38.7 15.1 31.5 12 24 12h-2.8c-7.5 0-14.7 3.1-19.6 8.5L5.6 17.7z"/></svg>,
  // Network icon
  <svg key="network" viewBox="0 0 48 48" className="w-12 h-12 text-blue-400/40"><rect x="4" y="4" width="12" height="12" rx="2" fill="currentColor" opacity="0.6"/><rect x="32" y="4" width="12" height="12" rx="2" fill="currentColor" opacity="0.6"/><rect x="18" y="32" width="12" height="12" rx="2" fill="currentColor" opacity="0.6"/><line x1="10" y1="16" x2="10" y2="28" stroke="currentColor" strokeWidth="2" opacity="0.3"/><line x1="38" y1="16" x2="38" y2="28" stroke="currentColor" strokeWidth="2" opacity="0.3"/><line x1="10" y1="28" x2="38" y2="28" stroke="currentColor" strokeWidth="2" opacity="0.3"/><line x1="24" y1="28" x2="24" y2="32" stroke="currentColor" strokeWidth="2" opacity="0.3"/></svg>,
  // Server icon
  <svg key="server" viewBox="0 0 48 48" className="w-12 h-12 text-emerald-400/40"><rect x="8" y="6" width="32" height="12" rx="2" fill="currentColor" opacity="0.5"/><rect x="8" y="22" width="32" height="12" rx="2" fill="currentColor" opacity="0.5"/><circle cx="14" cy="12" r="2" fill="currentColor" opacity="0.8"/><circle cx="14" cy="28" r="2" fill="currentColor" opacity="0.8"/><line x1="20" y1="12" x2="36" y2="12" stroke="currentColor" strokeWidth="1.5" opacity="0.3"/><line x1="20" y1="28" x2="36" y2="28" stroke="currentColor" strokeWidth="1.5" opacity="0.3"/></svg>,
  // Cable icon
  <svg key="cable" viewBox="0 0 48 48" className="w-12 h-12 text-purple-400/40"><path d="M12 12h8v8h-8z" fill="currentColor" opacity="0.4"/><path d="M28 12h8v8h-8z" fill="currentColor" opacity="0.4"/><path d="M12 28h8v8h-8z" fill="currentColor" opacity="0.4"/><path d="M28 28h8v8h-8z" fill="currentColor" opacity="0.4"/><path d="M20 16h8" stroke="currentColor" strokeWidth="2" opacity="0.3"/><path d="M16 20v8" stroke="currentColor" strokeWidth="2" opacity="0.3"/><path d="M32 20v8" stroke="currentColor" strokeWidth="2" opacity="0.3"/><path d="M20 32h8" stroke="currentColor" strokeWidth="2" opacity="0.3"/></svg>,
];

export default function Projects() {
  return (
    <section className="section-padding relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Projects"
          heading="Our Latest Projects"
          subtitle="Explore our showcase of featured works."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROJECTS.map((project, i) => (
            <ScrollReveal key={project.id} delay={i * 0.1}>
              <div className="group relative rounded-2xl overflow-hidden card-glow glass-card h-full flex flex-col">
                {/* Image area */}
                <div className={`aspect-[16/10] bg-gradient-to-br ${gradients[i]} relative overflow-hidden`}>
                  {/* Animated background pattern */}
                  <div className="absolute inset-0 dot-pattern opacity-40" />

                  {/* Center icon */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="group-hover:scale-110 transition-transform duration-500">
                      {iconElements[i]}
                    </div>
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-avante-500/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1.5 text-[11px] font-semibold tracking-wider uppercase bg-navy-950/70 backdrop-blur-md text-avante-400 rounded-lg border border-avante-500/15">
                      {project.category}
                    </span>
                  </div>

                  {/* External link icon */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
                    <div className="w-8 h-8 rounded-lg bg-navy-950/70 backdrop-blur-md border border-white/10 flex items-center justify-center">
                      <ExternalLink size={14} className="text-white/70" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-avante-400 transition-colors duration-300 leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-5 flex-1">
                    {project.description}
                  </p>
                  <div className="flex items-center gap-2 text-avante-400 text-sm font-medium">
                    <Link href="/projects" className="flex items-center gap-2">
                      View Project
                      <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform duration-300" />
                    </Link>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="text-center mt-14">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2.5 px-7 py-3.5 border border-white/10 hover:border-avante-500/30 text-white rounded-xl transition-all duration-300 hover:bg-white/[0.03] text-sm font-medium"
          >
            View All Projects
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
