"use client";

import { Mail, MapPin, Phone, Send } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";
import { SITE_CONFIG } from "@/lib/utils";

export default function ContactSection() {
  return (
    <section className="section-padding relative">
      {/* Ambient glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-avante-500/[0.03] rounded-full blur-[150px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Contact"
          heading="Get in Touch"
          description="Have a project in mind? We'd love to hear from you."
        />

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Info */}
          <ScrollReveal>
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">{SITE_CONFIG.name}</h3>
                <p className="text-gray-400">Hospitality technology field services company</p>
              </div>

              <div className="space-y-4">
                {[
                  { icon: MapPin, label: "Address", value: SITE_CONFIG.address },
                  { icon: Mail, label: "Email", value: SITE_CONFIG.email, href: `mailto:${SITE_CONFIG.email}` },
                  { icon: Phone, label: "Legal", value: `PAN: ${SITE_CONFIG.pan} | TAN: ${SITE_CONFIG.tan}` },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4 group">
                    <div className="w-11 h-11 rounded-xl bg-avante-500/10 flex items-center justify-center shrink-0 group-hover:bg-avante-500/15 transition-colors duration-300">
                      <item.icon size={18} className="text-avante-400" />
                    </div>
                    <div>
                      <p className="text-white font-medium text-sm mb-0.5">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="text-gray-400 text-sm hover:text-avante-400 transition-colors">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-gray-400 text-sm">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Map */}
              <div className="rounded-2xl overflow-hidden glass-card aspect-[16/9] relative">
                <iframe
                  src="https://www.openstreetmap.org/export/embed.html?bbox=76.95%2C29.68%2C77.02%2C29.72&layer=mapnik&marker=29.7%2C76.98"
                  className="w-full h-full border-0 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                  loading="lazy"
                  title="Avante Hospitality location"
                />
              </div>
            </div>
          </ScrollReveal>

          {/* Form */}
          <ScrollReveal direction="right" delay={0.15}>
            <form className="space-y-5 p-6 lg:p-8 rounded-3xl glass-card">
              <div className="mb-2">
                <h3 className="text-xl font-bold text-white mb-1">Send us a Message</h3>
                <p className="text-gray-400 text-sm">We&apos;ll get back to you within 24 hours.</p>
              </div>

              {[
                { name: "name", label: "Name", type: "text", placeholder: "Your name" },
                { name: "company", label: "Company", type: "text", placeholder: "Company name" },
                { name: "email", label: "Email", type: "email", placeholder: "you@company.com" },
                { name: "phone", label: "Phone", type: "tel", placeholder: "+1 (555) 000-0000" },
              ].map((field) => (
                <div key={field.name}>
                  <label className="block text-xs font-medium text-gray-400 mb-1.5 uppercase tracking-wider">{field.label}</label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    className="w-full px-4 py-3.5 bg-navy-800/60 border border-white/[0.06] rounded-xl text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-avante-500/40 focus:ring-2 focus:ring-avante-500/10 transition-all duration-300"
                  />
                </div>
              ))}

              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1.5 uppercase tracking-wider">Message</label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your project..."
                  className="w-full px-4 py-3.5 bg-navy-800/60 border border-white/[0.06] rounded-xl text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-avante-500/40 focus:ring-2 focus:ring-avante-500/10 transition-all duration-300 resize-none"
                />
              </div>

              <button
                type="submit"
                className="group w-full flex items-center justify-center gap-2.5 px-6 py-4 bg-avante-500 hover:bg-avante-400 text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-avante-500/20"
              >
                Send Message
                <Send size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
              </button>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
