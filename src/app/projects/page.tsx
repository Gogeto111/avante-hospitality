"use client";

import { ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { PROJECTS } from "@/lib/utils";
import Link from "next/link";

const allProjects = [
  ...PROJECTS,
  {
    id: 5,
    title: "Multi-Property WiFi Rollout",
    category: "WiFi",
    description: "Coordinated WiFi deployment across multiple hotel properties, ensuring consistent coverage and performance standards.",
  },
  {
    id: 6,
    title: "Hotel Network Upgrade",
    category: "Infrastructure",
    description: "Complete network infrastructure upgrade supporting high-speed data and modern hospitality technology requirements.",
  },
  {
    id: 7,
    title: "Conference Center WiFi",
    category: "WiFi",
    description: "High-density WiFi deployment for large conference and event spaces within hospitality properties.",
  },
  {
    id: 8,
    title: "Data Center Cabling",
    category: "Cabling",
    description: "Professional structured cabling for on-premise data centers supporting hospitality management systems.",
  },
];

export default function ProjectsPage() {
  return (
    <div className="pt-24">
      {/* Hero banner */}
      <section className="section-padding relative bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 text-xs font-medium tracking-wider uppercase text-avante-400 bg-avante-500/10 border border-avante-500/20 rounded-full mb-6">
            Projects
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Our <span className="text-gradient">Projects</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Explore our showcase of hospitality technology project categories and service capabilities.
          </p>
        </div>
      </section>

      {/* Projects grid */}
      <section className="section-padding relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {allProjects.map((project, i) => (
              <ScrollReveal key={project.id} delay={i * 0.08}>
                <div className="group rounded-2xl overflow-hidden glass-light hover:bg-white/[0.03] transition-all h-full flex flex-col">
                  {/* Image area */}
                  <div className="aspect-[16/10] bg-gradient-to-br from-navy-700 to-navy-800 relative overflow-hidden">
                    <div className="absolute inset-0 bg-avante-500/5 group-hover:bg-avante-500/10 transition-colors duration-500" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-20 h-20 rounded-full border border-avante-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                        <div className="w-10 h-10 rounded-full bg-avante-500/10" />
                      </div>
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 text-xs font-medium bg-navy-950/80 backdrop-blur-sm text-avante-400 rounded-full border border-avante-500/20">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-white font-semibold text-xl mb-3 group-hover:text-avante-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed flex-1">
                      {project.description}
                    </p>
                    <div className="mt-5 pt-4 border-t border-white/5">
                      <span className="inline-flex items-center gap-2 text-avante-400 text-sm font-medium">
                        View Project
                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* CTA */}
          <ScrollReveal className="mt-16 text-center">
            <p className="text-gray-400 text-lg mb-6">Have a project in mind?</p>
            <Link
              href="/request-technician"
              className="inline-flex items-center gap-2 px-8 py-4 bg-avante-500 hover:bg-avante-400 text-white font-semibold rounded-lg transition-all hover:shadow-xl hover:shadow-avante-500/25"
            >
              Request a Technician
              <ArrowRight size={18} />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
