"use client";

import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section className="section-padding relative">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] -translate-y-1/2 bg-avante-500/[0.03] rounded-full blur-[150px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="About Us"
          heading="About Avante"
          description="Avante Hospitality is a field services provider focused on the hospitality industry. We support hospitality technology companies, hotel IT integrators, and WiFi solution providers by delivering qualified technicians for on-site deployments and technical projects."
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text side */}
          <ScrollReveal>
            <div>
              <h3 className="text-2xl font-bold text-white mb-6 tracking-tight">What We Do</h3>
              <p className="text-gray-400 leading-relaxed mb-5">
                Avante Hospitality provides reliable, scalable, and efficient on-site technical support tailored for hospitality environments. We enable seamless deployments, faster issue resolution, and consistent performance across properties.
              </p>
              <p className="text-gray-400 leading-relaxed mb-10">
                From WiFi access point installations to complete network infrastructure deployments, our field technicians are equipped with the skills and experience to execute technical projects in hospitality settings with precision and professionalism.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Hospitality Focus", value: "Specialized", color: "from-avante-500/10 to-transparent" },
                  { label: "Technical Expertise", value: "Qualified", color: "from-blue-500/10 to-transparent" },
                  { label: "Project Delivery", value: "Reliable", color: "from-emerald-500/10 to-transparent" },
                  { label: "Global Reach", value: "Expanding", color: "from-purple-500/10 to-transparent" },
                ].map((item) => (
                  <div key={item.label} className="group p-5 rounded-2xl glass-card hover:bg-white/[0.03] transition-all duration-300">
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center mb-3`}>
                      <div className="w-2 h-2 rounded-full bg-avante-400" />
                    </div>
                    <p className="text-white font-bold text-lg leading-none mb-1">{item.value}</p>
                    <p className="text-gray-500 text-xs tracking-wide uppercase">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Visual side */}
          <ScrollReveal direction="right" delay={0.2}>
            <div className="relative">
              {/* Main visual */}
              <div className="aspect-[4/3] rounded-3xl overflow-hidden glass-card relative">
                <div className="absolute inset-0 bg-gradient-to-br from-avante-500/[0.06] via-transparent to-navy-800/50" />

                {/* Network visualization */}
                <svg viewBox="0 0 400 300" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  {/* Background hex grid pattern */}
                  {[...Array(8)].map((_, row) =>
                    [...Array(10)].map((_, col) => {
                      const x = col * 45 + (row % 2 ? 22 : 0);
                      const y = row * 40;
                      return (
                        <polygon
                          key={`hex-${row}-${col}`}
                          points={`${x},${y - 12} ${x + 10},${y - 6} ${x + 10},${y + 6} ${x},${y + 12} ${x - 10},${y + 6} ${x - 10},${y - 6}`}
                          fill="none"
                          stroke="rgba(249,115,22,0.04)"
                          strokeWidth="0.5"
                        />
                      );
                    })
                  )}

                  {/* Connection lines */}
                  <line x1="100" y1="80" x2="200" y2="150" stroke="rgba(249,115,22,0.12)" strokeWidth="1" />
                  <line x1="200" y1="150" x2="300" y2="80" stroke="rgba(249,115,22,0.12)" strokeWidth="1" />
                  <line x1="200" y1="150" x2="150" y2="230" stroke="rgba(249,115,22,0.12)" strokeWidth="1" />
                  <line x1="200" y1="150" x2="300" y2="220" stroke="rgba(249,115,22,0.12)" strokeWidth="1" />
                  <line x1="100" y1="80" x2="50" y2="180" stroke="rgba(249,115,22,0.08)" strokeWidth="0.8" />
                  <line x1="300" y1="80" x2="350" y2="170" stroke="rgba(249,115,22,0.08)" strokeWidth="0.8" />
                  <line x1="150" y1="230" x2="50" y2="180" stroke="rgba(249,115,22,0.08)" strokeWidth="0.8" />
                  <line x1="300" y1="220" x2="350" y2="170" stroke="rgba(249,115,22,0.08)" strokeWidth="0.8" />
                  <line x1="100" y1="80" x2="150" y2="230" stroke="rgba(249,115,22,0.05)" strokeWidth="0.5" strokeDasharray="4,4" />
                  <line x1="300" y1="80" x2="300" y2="220" stroke="rgba(249,115,22,0.05)" strokeWidth="0.5" strokeDasharray="4,4" />

                  {/* Animated data pulse along lines */}
                  <circle r="3" fill="rgba(249,115,22,0.5)">
                    <animateMotion dur="4s" repeatCount="indefinite" path="M100,80 L200,150 L300,80" />
                  </circle>
                  <circle r="2.5" fill="rgba(249,115,22,0.4)">
                    <animateMotion dur="5s" repeatCount="indefinite" path="M200,150 L150,230 L50,180" />
                  </circle>
                  <circle r="2" fill="rgba(249,115,22,0.35)">
                    <animateMotion dur="6s" repeatCount="indefinite" path="M200,150 L300,220 L350,170" />
                  </circle>

                  {/* Nodes */}
                  <circle cx="200" cy="150" r="14" fill="rgba(249,115,22,0.15)" stroke="rgba(249,115,22,0.4)" strokeWidth="2">
                    <animate attributeName="r" values="14;16;14" dur="3s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="200" cy="150" r="5" fill="rgba(249,115,22,0.6)" />

                  {[
                    { cx: 100, cy: 80, r: 7 },
                    { cx: 300, cy: 80, r: 7 },
                    { cx: 150, cy: 230, r: 7 },
                    { cx: 300, cy: 220, r: 7 },
                    { cx: 50, cy: 180, r: 5 },
                    { cx: 350, cy: 170, r: 5 },
                  ].map((n, i) => (
                    <g key={i}>
                      <circle cx={n.cx} cy={n.cy} r={n.r} fill="rgba(249,115,22,0.12)" stroke="rgba(249,115,22,0.3)" strokeWidth="1" />
                      <circle cx={n.cx} cy={n.cy} r={2.5} fill="rgba(249,115,22,0.5)" />
                    </g>
                  ))}
                </svg>
              </div>

              {/* Floating accents */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-avante-500/[0.06] rounded-3xl blur-2xl pointer-events-none" />
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-avante-500/[0.04] rounded-2xl blur-xl pointer-events-none" />
              <div className="absolute top-1/2 -right-8 w-16 h-16 border border-avante-500/10 rounded-xl rotate-12 pointer-events-none hidden lg:block" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
