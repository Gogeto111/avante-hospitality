"use client";

import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";
import { HOW_IT_WORKS_STEPS } from "@/lib/utils";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-padding relative">
      {/* Ambient glow */}
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] -translate-y-1/2 bg-avante-500/[0.03] rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Process"
          heading="From Request to On-Site Execution"
          description="A streamlined process to get skilled technicians where they're needed."
        />

        {/* Desktop horizontal timeline */}
        <div className="hidden lg:block relative">
          {/* Connection line with glow */}
          <div className="absolute top-[60px] left-[12%] right-[12%] h-[2px]">
            <div className="w-full h-full bg-gradient-to-r from-transparent via-avante-500/25 to-transparent" />
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-avante-500/10 to-transparent blur-sm" />
          </div>

          <div className="grid grid-cols-4 gap-6">
            {HOW_IT_WORKS_STEPS.map((step, i) => (
              <ScrollReveal key={step.number} delay={i * 0.12}>
                <div className="relative flex flex-col items-center text-center">
                  {/* Node */}
                  <motion.div
                    initial={{ scale: 0, rotate: -10 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.12, type: "spring", stiffness: 180, damping: 15 }}
                    className="relative z-10 w-[120px] h-[120px] rounded-3xl glass-card flex items-center justify-center mb-8 group"
                  >
                    {/* Inner glow */}
                    <div className="absolute inset-0 rounded-3xl bg-avante-500/[0.04] animate-pulse-slow" />
                    <span className="text-4xl font-bold bg-gradient-to-b from-avante-400 to-avante-600 bg-clip-text text-transparent">
                      {step.number}
                    </span>
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-white font-semibold text-lg mb-2.5">{step.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed max-w-[200px]">
                    {step.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Mobile vertical timeline */}
        <div className="lg:hidden relative">
          {/* Vertical line with glow */}
          <div className="absolute top-0 bottom-0 left-[59px] w-[2px]">
            <div className="w-full h-full bg-gradient-to-b from-transparent via-avante-500/20 to-transparent" />
          </div>

          <div className="space-y-10">
            {HOW_IT_WORKS_STEPS.map((step, i) => (
              <ScrollReveal key={step.number} delay={i * 0.1}>
                <div className="flex gap-6 items-start">
                  {/* Node */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 180 }}
                    className="relative z-10 w-[120px] h-[120px] rounded-3xl glass-card flex items-center justify-center shrink-0"
                  >
                    <div className="absolute inset-0 rounded-3xl bg-avante-500/[0.04] animate-pulse-slow" />
                    <span className="text-3xl font-bold bg-gradient-to-b from-avante-400 to-avante-600 bg-clip-text text-transparent">
                      {step.number}
                    </span>
                  </motion.div>

                  {/* Content */}
                  <div className="pt-6">
                    <h3 className="text-white font-semibold text-lg mb-2">{step.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
