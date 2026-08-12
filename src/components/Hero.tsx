"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Wifi, Globe, Zap, Shield, ChevronDown } from "lucide-react";
import AnimatedBackground from "./AnimatedBackground";

const trustItems = [
  { icon: Wifi, label: "Skilled Field Technicians" },
  { icon: Globe, label: "Global Coverage" },
  { icon: Zap, label: "Fast Deployment" },
  { icon: Shield, label: "Cost Efficient" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Deep background */}
      <div className="absolute inset-0 bg-navy-950" />
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <AnimatedBackground />

      {/* Hero glow orb */}
      <div className="absolute top-[-20%] left-[20%] w-[700px] h-[700px] rounded-full bg-avante-500/[0.04] blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[10%] w-[500px] h-[500px] rounded-full bg-avante-500/[0.03] blur-[120px] pointer-events-none" />

      {/* Diagonal accent lines */}
      <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] right-[-10%] w-[600px] h-[1px] bg-gradient-to-l from-transparent via-avante-500/20 to-transparent rotate-[-25deg]" />
        <div className="absolute top-[40%] right-[-5%] w-[400px] h-[1px] bg-gradient-to-l from-transparent via-avante-500/10 to-transparent rotate-[-25deg]" />
        <div className="absolute bottom-[30%] left-[-5%] w-[500px] h-[1px] bg-gradient-to-r from-transparent via-avante-500/10 to-transparent rotate-[25deg]" />
      </div>

      {/* Floating geometric shapes */}
      <div className="absolute top-[15%] right-[15%] w-20 h-20 border border-avante-500/10 rounded-xl rotate-45 animate-float pointer-events-none hidden lg:block" />
      <div className="absolute bottom-[25%] right-[25%] w-12 h-12 border border-avante-500/8 rounded-lg rotate-12 animate-float pointer-events-none hidden lg:block" style={{ animationDelay: "2s" }} />
      <div className="absolute top-[60%] left-[8%] w-8 h-8 border border-avante-500/6 rounded-full animate-float pointer-events-none hidden lg:block" style={{ animationDelay: "4s" }} />

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-navy-950 via-navy-950/80 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-0 w-full">
        <div className="max-w-4xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <span className="inline-flex items-center gap-2.5 px-5 py-2 text-xs font-semibold tracking-[0.15em] uppercase text-avante-400 bg-avante-500/[0.08] border border-avante-500/15 rounded-full mb-8 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-avante-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-avante-500" />
              </span>
              Hospitality Technology Services
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] xl:text-[5rem] font-bold text-white leading-[1.05] tracking-tight mb-7"
          >
            Global Field Technicians
            <br />
            for{" "}
            <span className="relative inline-block">
              <span className="text-gradient">Hospitality Technology</span>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="absolute -bottom-2 left-0 right-0 h-[3px] bg-gradient-to-r from-avante-500 to-avante-300 origin-left rounded-full"
              />
            </span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-lg sm:text-xl text-gray-400 max-w-2xl mb-12 leading-relaxed"
          >
            Avante Hospitality provides skilled field technicians for hospitality technology, including WiFi installation, networking, and troubleshooting.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex flex-col sm:flex-row gap-4 mb-20"
          >
            <Link
              href="/request-technician"
              className="group relative inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-avante-500 hover:bg-avante-400 text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-avante-500/30 text-base overflow-hidden"
            >
              <span className="relative z-10">Request a Technician</span>
              <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gradient-to-r from-avante-600 to-avante-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>
            <Link
              href="/join-technician"
              className="group relative inline-flex items-center justify-center gap-2.5 px-8 py-4 border border-white/10 hover:border-white/25 text-white font-semibold rounded-xl transition-all duration-300 hover:bg-white/[0.04] text-base backdrop-blur-sm"
            >
              Join as a Technician
            </Link>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3"
          >
            {trustItems.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.65 + i * 0.08 }}
                className="group flex items-center gap-3 p-3.5 rounded-xl glass-card hover:bg-white/[0.04] transition-all duration-300 cursor-default"
              >
                <div className="w-10 h-10 rounded-xl bg-avante-500/10 flex items-center justify-center shrink-0 group-hover:bg-avante-500/15 transition-colors duration-300">
                  <item.icon size={18} className="text-avante-400" />
                </div>
                <span className="text-sm text-gray-300 font-medium leading-tight">{item.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.2em] uppercase text-gray-500 font-medium">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={18} className="text-gray-500" />
        </motion.div>
      </motion.div>
    </section>
  );
}
