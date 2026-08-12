"use client";

import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";

export default function GlobalCoverage() {
  return (
    <section className="section-padding relative bg-navy-900/40 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-avante-500/[0.03] rounded-full blur-[150px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Coverage"
          heading="Global Coverage"
          subtitle="Explore our global service coverage"
          description="We operate across multiple regions, providing reliable technician services tailored to hospitality businesses worldwide."
        />

        {/* World Map */}
        <ScrollReveal>
          <div className="relative rounded-3xl overflow-hidden glass-card p-6 sm:p-8 lg:p-12">
            {/* Map background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-avante-500/[0.04] rounded-full blur-[100px] pointer-events-none" />

            <div className="relative aspect-[2/1] w-full">
              <svg viewBox="0 0 1000 500" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                {/* Grid */}
                {[...Array(21)].map((_, i) => (
                  <line key={`h${i}`} x1="0" y1={i * 25} x2="1000" y2={i * 25} stroke="rgba(255,255,255,0.02)" strokeWidth="0.5" />
                ))}
                {[...Array(41)].map((_, i) => (
                  <line key={`v${i}`} x1={i * 25} y1="0" x2={i * 25} y2="500" stroke="rgba(255,255,255,0.02)" strokeWidth="0.5" />
                ))}

                {/* Continents */}
                <path d="M150,100 L200,80 L260,90 L280,120 L270,160 L250,180 L220,200 L180,190 L150,160 L140,130 Z" fill="rgba(249,115,22,0.05)" stroke="rgba(249,115,22,0.12)" strokeWidth="0.8" />
                <path d="M220,220 L250,210 L270,230 L280,280 L270,330 L250,370 L230,380 L210,350 L200,300 L205,260 Z" fill="rgba(249,115,22,0.05)" stroke="rgba(249,115,22,0.12)" strokeWidth="0.8" />
                <path d="M440,80 L480,70 L520,80 L540,100 L530,130 L510,140 L480,135 L460,120 L445,100 Z" fill="rgba(249,115,22,0.05)" stroke="rgba(249,115,22,0.12)" strokeWidth="0.8" />
                <path d="M460,160 L500,150 L530,170 L540,220 L530,280 L510,320 L480,330 L460,310 L450,260 L445,210 Z" fill="rgba(249,115,22,0.05)" stroke="rgba(249,115,22,0.12)" strokeWidth="0.8" />
                <path d="M560,60 L650,50 L740,70 L780,100 L790,140 L770,170 L720,180 L660,175 L600,160 L560,130 L550,100 Z" fill="rgba(249,115,22,0.05)" stroke="rgba(249,115,22,0.12)" strokeWidth="0.8" />
                <path d="M640,160 L670,155 L685,175 L680,210 L660,230 L640,225 L630,200 L632,175 Z" fill="rgba(249,115,22,0.08)" stroke="rgba(249,115,22,0.25)" strokeWidth="1.2" />
                <path d="M760,300 L810,290 L840,310 L845,340 L830,360 L790,365 L765,350 L755,325 Z" fill="rgba(249,115,22,0.05)" stroke="rgba(249,115,22,0.12)" strokeWidth="0.8" />

                {/* Glowing location points */}
                {[
                  { cx: 660, cy: 195, r: 6, pulse: true },
                  { cx: 490, cy: 105, r: 4.5 },
                  { cx: 210, cy: 140, r: 4.5 },
                  { cx: 800, cy: 325, r: 4 },
                  { cx: 500, cy: 240, r: 3.5 },
                  { cx: 730, cy: 120, r: 4 },
                  { cx: 240, cy: 290, r: 3.5 },
                ].map((point, i) => (
                  <g key={i}>
                    {point.pulse && (
                      <circle cx={point.cx} cy={point.cy} r={point.r * 4} fill="rgba(249,115,22,0.04)">
                        <animate attributeName="r" values={`${point.r * 4};${point.r * 5.5};${point.r * 4}`} dur="4s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="1;0.5;1" dur="4s" repeatCount="indefinite" />
                      </circle>
                    )}
                    <circle cx={point.cx} cy={point.cy} r={point.r * 2.5} fill="rgba(249,115,22,0.04)">
                      <animate attributeName="r" values={`${point.r * 2.5};${point.r * 3.5};${point.r * 2.5}`} dur={`${3 + i * 0.4}s`} repeatCount="indefinite" />
                    </circle>
                    <circle cx={point.cx} cy={point.cy} r={point.r} fill="rgba(249,115,22,0.35)" stroke="rgba(249,115,22,0.6)" strokeWidth="1.5" />
                    <circle cx={point.cx} cy={point.cy} r={point.r * 0.4} fill="rgba(249,115,22,0.8)" />
                  </g>
                ))}

                {/* Connection lines */}
                {[
                  [660, 195, 490, 105],
                  [660, 195, 730, 120],
                  [660, 195, 800, 325],
                  [490, 105, 210, 140],
                  [490, 105, 500, 240],
                ].map(([x1, y1, x2, y2], i) => (
                  <g key={i}>
                    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(249,115,22,0.08)" strokeWidth="0.8" strokeDasharray="4,4">
                      <animate attributeName="stroke-dashoffset" values="0;8" dur="2s" repeatCount="indefinite" />
                    </line>
                    <circle r="2" fill="rgba(249,115,22,0.4)">
                      <animateMotion dur={`${5 + i}s`} repeatCount="indefinite" path={`M${x1},${y1} L${x2},${y2}`} />
                    </circle>
                  </g>
                ))}
              </svg>
            </div>

            {/* CTA */}
            <div className="mt-10 text-center">
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl glass-light mb-5">
                <MapPin size={18} className="text-avante-400" />
                <span className="text-gray-300 text-sm font-medium">Serving hospitality businesses across multiple regions</span>
              </div>
              <p className="text-gray-300 text-lg mb-5">Need a technician at your location?</p>
              <Link
                href="/request-technician"
                className="group inline-flex items-center gap-2.5 px-8 py-4 bg-avante-500 hover:bg-avante-400 text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-avante-500/30"
              >
                Request a Technician
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
