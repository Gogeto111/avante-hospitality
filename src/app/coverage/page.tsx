"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

export default function CoveragePage() {
  const regions = [
    { name: "India", description: "Our home base with extensive coverage across major cities and hospitality hubs." },
    { name: "Southeast Asia", description: "Supporting hospitality technology deployments across the region." },
    { name: "Middle East", description: "Technical field services for growing hospitality markets." },
    { name: "Europe", description: "Coverage across key European hospitality technology markets." },
    { name: "Africa", description: "Expanding technical support for emerging hospitality markets." },
    { name: "Australia", description: "Field technician services for the Australasian hospitality sector." },
  ];

  return (
    <div className="pt-24">
      {/* Hero banner */}
      <section className="section-padding relative bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 text-xs font-medium tracking-wider uppercase text-avante-400 bg-avante-500/10 border border-avante-500/20 rounded-full mb-6">
            Coverage
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Global <span className="text-gradient">Coverage</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            We operate across multiple regions, providing reliable technician services tailored to hospitality businesses worldwide.
          </p>
        </div>
      </section>

      {/* Map section */}
      <section className="section-padding relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="relative rounded-2xl overflow-hidden glass-light p-8 lg:p-12 mb-16">
              <div className="relative aspect-[2/1] w-full">
                <svg viewBox="0 0 1000 500" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  {[...Array(20)].map((_, i) => (
                    <line key={`h${i}`} x1="0" y1={i * 25} x2="1000" y2={i * 25} stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
                  ))}
                  {[...Array(40)].map((_, i) => (
                    <line key={`v${i}`} x1={i * 25} y1="0" x2={i * 25} y2="500" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
                  ))}
                  <path d="M150,100 L200,80 L260,90 L280,120 L270,160 L250,180 L220,200 L180,190 L150,160 L140,130 Z" fill="rgba(249,115,22,0.06)" stroke="rgba(249,115,22,0.15)" strokeWidth="1" />
                  <path d="M220,220 L250,210 L270,230 L280,280 L270,330 L250,370 L230,380 L210,350 L200,300 L205,260 Z" fill="rgba(249,115,22,0.06)" stroke="rgba(249,115,22,0.15)" strokeWidth="1" />
                  <path d="M440,80 L480,70 L520,80 L540,100 L530,130 L510,140 L480,135 L460,120 L445,100 Z" fill="rgba(249,115,22,0.06)" stroke="rgba(249,115,22,0.15)" strokeWidth="1" />
                  <path d="M460,160 L500,150 L530,170 L540,220 L530,280 L510,320 L480,330 L460,310 L450,260 L445,210 Z" fill="rgba(249,115,22,0.06)" stroke="rgba(249,115,22,0.15)" strokeWidth="1" />
                  <path d="M560,60 L650,50 L740,70 L780,100 L790,140 L770,170 L720,180 L660,175 L600,160 L560,130 L550,100 Z" fill="rgba(249,115,22,0.06)" stroke="rgba(249,115,22,0.15)" strokeWidth="1" />
                  <path d="M640,160 L670,155 L685,175 L680,210 L660,230 L640,225 L630,200 L632,175 Z" fill="rgba(249,115,22,0.1)" stroke="rgba(249,115,22,0.3)" strokeWidth="1.5" />
                  <path d="M760,300 L810,290 L840,310 L845,340 L830,360 L790,365 L765,350 L755,325 Z" fill="rgba(249,115,22,0.06)" stroke="rgba(249,115,22,0.15)" strokeWidth="1" />
                  {[
                    { cx: 660, cy: 195, r: 5 },
                    { cx: 490, cy: 105, r: 4 },
                    { cx: 210, cy: 140, r: 4 },
                    { cx: 800, cy: 325, r: 3.5 },
                    { cx: 500, cy: 240, r: 3 },
                    { cx: 730, cy: 120, r: 3.5 },
                    { cx: 240, cy: 290, r: 3 },
                  ].map((point, i) => (
                    <g key={i}>
                      <circle cx={point.cx} cy={point.cy} r={point.r * 3} fill="rgba(249,115,22,0.05)">
                        <animate attributeName="r" values={`${point.r * 3};${point.r * 4};${point.r * 3}`} dur={`${3 + i * 0.5}s`} repeatCount="indefinite" />
                      </circle>
                      <circle cx={point.cx} cy={point.cy} r={point.r} fill="rgba(249,115,22,0.4)" stroke="rgba(249,115,22,0.7)" strokeWidth="1.5" />
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </ScrollReveal>

          {/* Regions */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {regions.map((region, i) => (
              <ScrollReveal key={region.name} delay={i * 0.08}>
                <div className="p-6 rounded-xl glass-light hover:bg-white/[0.03] transition-all">
                  <h3 className="text-white font-semibold text-lg mb-2">{region.name}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{region.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* CTA */}
          <ScrollReveal className="text-center">
            <p className="text-gray-400 text-lg mb-4">Need a technician at your location?</p>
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
