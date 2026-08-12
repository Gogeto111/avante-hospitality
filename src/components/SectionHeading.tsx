"use client";

import ScrollReveal from "./ScrollReveal";

interface SectionHeadingProps {
  badge?: string;
  heading: string;
  subtitle?: string;
  description?: string;
  center?: boolean;
}

export default function SectionHeading({
  badge,
  heading,
  subtitle,
  description,
  center = true,
}: SectionHeadingProps) {
  return (
    <ScrollReveal className={`mb-14 lg:mb-16 ${center ? "text-center" : ""}`}>
      {badge && (
        <span className="inline-flex items-center gap-2 px-4 py-1.5 text-[11px] font-semibold tracking-[0.15em] uppercase text-avante-400 bg-avante-500/[0.08] border border-avante-500/15 rounded-full mb-5">
          <span className="w-1 h-1 bg-avante-500 rounded-full" />
          {badge}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white mb-4 tracking-tight leading-tight">
        {heading}
      </h2>
      {subtitle && (
        <p className="text-lg text-avante-400/90 font-medium">{subtitle}</p>
      )}
      {description && (
        <p className="mt-4 text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
      )}
    </ScrollReveal>
  );
}
