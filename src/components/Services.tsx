"use client";

import { ArrowRight } from "lucide-react";
import {
  Wifi,
  Router,
  Wrench,
  Radio,
  Network,
  Zap,
  Server,
  Cable,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";
import { SERVICES } from "@/lib/utils";
import Link from "next/link";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Wifi,
  Router,
  Wrench,
  Radio,
  Network,
  Zap,
  Server,
  Cable,
};

export default function Services() {
  return (
    <section className="section-padding relative bg-navy-900/40">
      {/* Subtle grid overlay */}
      <div className="absolute inset-0 dot-pattern opacity-30 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Services"
          heading="Our Services"
          subtitle="Reliable technical execution for hospitality environments."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {SERVICES.map((service, i) => {
            const Icon = iconMap[service.icon] || Wifi;
            return (
              <ScrollReveal key={service.id} delay={i * 0.06}>
                <Link
                  href={`/services#${service.slug}`}
                  className="group relative block p-6 rounded-2xl card-glow glass-card hover:bg-white/[0.03] transition-all duration-500 h-full overflow-hidden"
                >
                  {/* Top accent line */}
                  <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-avante-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Corner accent */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-avante-500/[0.03] rounded-bl-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Number */}
                  <span className="text-[11px] text-gray-600 font-mono tracking-wider mb-5 block">
                    {String(service.id).padStart(2, "0")}
                  </span>

                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-avante-500/15 to-avante-500/5 flex items-center justify-center mb-5 group-hover:from-avante-500/25 group-hover:to-avante-500/10 transition-all duration-500 group-hover:scale-105">
                    <Icon size={24} className="text-avante-400 group-hover:text-avante-300 transition-colors duration-300" />
                  </div>

                  {/* Title */}
                  <h3 className="text-white font-semibold text-[17px] mb-3 group-hover:text-avante-400 transition-colors duration-300 leading-snug">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Arrow */}
                  <div className="flex items-center gap-2 text-avante-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-400 translate-y-2 group-hover:translate-y-0 mt-auto">
                    Learn more
                    <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform duration-300" />
                  </div>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal className="text-center mt-14">
          <Link
            href="/services"
            className="group inline-flex items-center gap-2.5 px-7 py-3.5 border border-white/10 hover:border-avante-500/30 text-white rounded-xl transition-all duration-300 hover:bg-white/[0.03] text-sm font-medium"
          >
            View All Services
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
