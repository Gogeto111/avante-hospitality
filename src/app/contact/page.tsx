"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, CheckCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/utils";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="pt-24">
      {/* Hero banner */}
      <section className="section-padding relative bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 text-xs font-medium tracking-wider uppercase text-avante-400 bg-avante-500/10 border border-avante-500/20 rounded-full mb-6">
            Contact
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Get in <span className="text-gradient">Touch</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Have a question or project in mind? We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">{SITE_CONFIG.name}</h2>
                <p className="text-gray-400">Hospitality technology field services company</p>
              </div>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-avante-500/10 flex items-center justify-center shrink-0">
                    <MapPin size={18} className="text-avante-400" />
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">Address</p>
                    <p className="text-gray-400 text-sm mt-1">{SITE_CONFIG.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-avante-500/10 flex items-center justify-center shrink-0">
                    <Mail size={18} className="text-avante-400" />
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">Email</p>
                    <a href={`mailto:${SITE_CONFIG.email}`} className="text-gray-400 text-sm mt-1 hover:text-avante-400 transition-colors">
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-avante-500/10 flex items-center justify-center shrink-0">
                    <Phone size={18} className="text-avante-400" />
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">Legal Information</p>
                    <p className="text-gray-400 text-sm mt-1">PAN: {SITE_CONFIG.pan}</p>
                    <p className="text-gray-400 text-sm">TAN: {SITE_CONFIG.tan}</p>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="rounded-xl overflow-hidden glass-light aspect-[16/9] relative">
                <iframe
                  src="https://www.openstreetmap.org/export/embed.html?bbox=76.95%2C29.68%2C77.02%2C29.72&layer=mapnik&marker=29.7%2C76.98"
                  className="w-full h-full border-0"
                  loading="lazy"
                  title="Avante Hospitality location"
                />
              </div>
            </div>

            {/* Form */}
            <div>
              {submitted ? (
                <div className="h-full flex items-center justify-center p-8 rounded-2xl glass-light">
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle size={40} className="text-green-400" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">Message Sent</h3>
                    <p className="text-gray-400 leading-relaxed">
                      Thank you for reaching out. We&apos;ll get back to you shortly.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 p-6 lg:p-10 rounded-2xl glass-light">
                  <h3 className="text-xl font-bold text-white mb-2">Send us a Message</h3>
                  <p className="text-gray-400 text-sm mb-6">Fill out the form below and we&apos;ll get back to you.</p>

                  {[
                    { name: "name", label: "Name", type: "text", placeholder: "Your name" },
                    { name: "company", label: "Company", type: "text", placeholder: "Company name" },
                    { name: "email", label: "Email", type: "email", placeholder: "you@company.com" },
                    { name: "phone", label: "Phone", type: "tel", placeholder: "+1 (555) 000-0000" },
                  ].map((field) => (
                    <div key={field.name}>
                      <label className="block text-sm font-medium text-gray-300 mb-1.5">{field.label}</label>
                      <input
                        type={field.type}
                        required
                        placeholder={field.placeholder}
                        className="w-full px-4 py-3 bg-navy-800/50 border border-white/10 rounded-lg text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-avante-500/50 focus:ring-1 focus:ring-avante-500/25 transition-colors"
                      />
                    </div>
                  ))}

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1.5">Message *</label>
                    <textarea
                      rows={5}
                      required
                      placeholder="Tell us about your project or inquiry..."
                      className="w-full px-4 py-3 bg-navy-800/50 border border-white/10 rounded-lg text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-avante-500/50 focus:ring-1 focus:ring-avante-500/25 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full px-6 py-4 bg-avante-500 hover:bg-avante-400 disabled:bg-avante-500/50 text-white font-semibold rounded-lg transition-all hover:shadow-lg hover:shadow-avante-500/25 disabled:cursor-not-allowed"
                  >
                    {loading ? "Sending..." : "Send Message"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
