"use client";

import { DollarSign, Users, Globe, Clock } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";
import { WHY_CHOOSE_US } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  DollarSign,
  Users,
  Globe,
  Clock,
};

const accentColors = [
  "from-emerald-500/15 to-emerald-500/5",
  "from-blue-500/15 to-blue-500/5",
  "from-purple-500/15 to-purple-500/5",
  "from-amber-500/15 to-amber-500/5",
];

const iconColors = ["text-emerald-400", "text-blue-400", "text-purple-400", "text-amber-400"];

export default function WhyChooseUs() {
  return (
    <section className="section-padding relative bg-navy-900/40">
      <div className="absolute inset-0 grid-pattern opacity-20 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Why Us"
          heading="Why Choose Avante"
          subtitle="Reliable technical execution designed for hospitality technology projects."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_CHOOSE_US.map((item, i) => {
            const Icon = iconMap[item.icon] || Globe;
            return (
              <ScrollReveal key={item.title} delay={i * 0.1}>
                <div className="group relative p-7 rounded-2xl card-glow glass-card hover:bg-white/[0.03] transition-all duration-500 h-full overflow-hidden">
                  {/* Top gradient accent */}
                  <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${accentColors[i]} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                  {/* Background glow */}
                  <div className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br ${accentColors[i]} rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />

                  <div className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${accentColors[i]} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                    <Icon size={24} className={iconColors[i]} />
                  </div>

                  <h3 className="text-white font-semibold text-lg mb-3 leading-snug">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
