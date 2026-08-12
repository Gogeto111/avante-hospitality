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
import ScrollReveal from "@/components/ScrollReveal";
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

const expandedDescriptions: Record<string, string> = {
  "wifi-access-point-installation":
    "Our WiFi access point installation service covers site assessment, strategic placement, configuration, and testing of wireless access points across hotel properties. We ensure optimal coverage, minimal interference, and reliable connectivity for guests and staff alike. Our technicians work with leading WiFi hardware vendors and are experienced in various hospitality-grade access point systems.",
  "network-hardware-installation":
    "We provide comprehensive network hardware installation services including switches, routers, firewalls, and connectivity equipment. Our technicians handle physical installation, cable management, initial configuration, and basic testing to ensure your network infrastructure is ready for production deployment in hospitality environments.",
  "hotel-it-troubleshooting":
    "Avante Hospitality offers rapid-response on-site troubleshooting for IT issues affecting hospitality technology systems. From connectivity problems and hardware failures to network performance issues, our technicians diagnose and resolve problems efficiently to minimize downtime and impact on hotel operations.",
  "wireless-site-surveys":
    "Our wireless site survey service provides a thorough assessment of WiFi coverage, signal strength, and potential interference in hospitality environments. We deliver detailed reports with recommendations for access point placement, channel optimization, and infrastructure improvements to achieve optimal wireless performance.",
  "network-infrastructure-deployment":
    "End-to-end deployment support for hospitality networking infrastructure, from initial planning and design review through physical installation, configuration, and commissioning. Our technicians work as an extension of your team to ensure projects are delivered on time and to specification.",
  "enterprise-wifi-optimization":
    "Technical deployment and optimization support for high-performance enterprise WiFi environments. Our technicians assist with configuration tuning, capacity planning, roaming optimization, and performance testing to ensure your hospitality WiFi meets enterprise-grade standards.",
  "server-infrastructure-support":
    "Reliable on-site support for server and infrastructure installation and maintenance projects. Our technicians handle physical server setup, rack mounting, cable management, basic configuration, and hardware maintenance to keep your hospitality IT infrastructure running smoothly.",
  "structured-cabling-solutions":
    "Professional structured cabling services including cable installation, termination, testing, labeling, and documentation. Our technicians support horizontal and backbone cabling, rack setup, patch panel installation, and physical network infrastructure for new builds and renovations in hospitality properties.",
};

export default function ServicesPage() {
  return (
    <div className="pt-24">
      {/* Hero banner */}
      <section className="section-padding relative bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 text-xs font-medium tracking-wider uppercase text-avante-400 bg-avante-500/10 border border-avante-500/20 rounded-full mb-6">
            Services
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Our <span className="text-gradient">Services</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Reliable technical execution for hospitality environments. From WiFi installation to full network infrastructure deployment.
          </p>
        </div>
      </section>

      {/* Services detail */}
      <section className="section-padding relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {SERVICES.map((service, i) => {
              const Icon = iconMap[service.icon] || Wifi;
              const expanded = expandedDescriptions[service.slug] || service.description;
              return (
                <ScrollReveal key={service.id} delay={i * 0.05}>
                  <div
                    id={service.slug}
                    className="group p-6 lg:p-8 rounded-2xl glass-light hover:bg-white/[0.03] transition-all scroll-mt-28"
                  >
                    <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
                      {/* Icon and number */}
                      <div className="flex items-start gap-5 shrink-0">
                        <span className="text-xs text-gray-600 font-mono mt-1">
                          {String(service.id).padStart(2, "0")}
                        </span>
                        <div className="w-14 h-14 rounded-xl bg-avante-500/10 flex items-center justify-center group-hover:bg-avante-500/20 transition-colors">
                          <Icon size={24} className="text-avante-400" />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-avante-400 transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-gray-400 leading-relaxed">{expanded}</p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          {/* CTA */}
          <ScrollReveal className="mt-16 text-center">
            <p className="text-gray-400 text-lg mb-6">Ready to get started?</p>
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
