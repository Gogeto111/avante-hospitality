"use client";

import { useState } from "react";
import { CheckCircle } from "lucide-react";

const serviceOptions = [
  "WiFi Access Point Installation",
  "Network Hardware Installation",
  "Hotel IT Troubleshooting",
  "Wireless Site Surveys",
  "Network Infrastructure Deployment",
  "Enterprise WiFi Optimization",
  "Server & Infrastructure Support",
  "Structured Cabling Solutions",
];

const urgencyOptions = ["Standard", "Urgent", "Critical"];

export default function RequestTechnicianPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="pt-24 min-h-screen flex items-center justify-center">
        <div className="max-w-md mx-auto px-4 text-center">
          <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-green-400" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-4">Request Submitted</h1>
          <p className="text-gray-400 leading-relaxed mb-8">
            Thank you for your technician request. Our team will review your requirements and get back to you shortly.
          </p>
          <a
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-avante-500 hover:bg-avante-400 text-white font-medium rounded-lg transition-all"
          >
            Return Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24">
      {/* Hero banner */}
      <section className="section-padding relative bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 text-xs font-medium tracking-wider uppercase text-avante-400 bg-avante-500/10 border border-avante-500/20 rounded-full mb-6">
            Get Started
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Request a <span className="text-gradient">Technician</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Tell us about your project and we&apos;ll match you with the right field technician.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="section-padding relative">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSubmit} className="space-y-6 p-6 lg:p-10 rounded-2xl glass-light">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  className="w-full px-4 py-3 bg-navy-800/50 border border-white/10 rounded-lg text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-avante-500/50 focus:ring-1 focus:ring-avante-500/25 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Company Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Company Inc."
                  className="w-full px-4 py-3 bg-navy-800/50 border border-white/10 rounded-lg text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-avante-500/50 focus:ring-1 focus:ring-avante-500/25 transition-colors"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Work Email *</label>
                <input
                  type="email"
                  required
                  placeholder="you@company.com"
                  className="w-full px-4 py-3 bg-navy-800/50 border border-white/10 rounded-lg text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-avante-500/50 focus:ring-1 focus:ring-avante-500/25 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Phone Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="+1 (555) 000-0000"
                  className="w-full px-4 py-3 bg-navy-800/50 border border-white/10 rounded-lg text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-avante-500/50 focus:ring-1 focus:ring-avante-500/25 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Project Location *</label>
              <input
                type="text"
                required
                placeholder="City, Country"
                className="w-full px-4 py-3 bg-navy-800/50 border border-white/10 rounded-lg text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-avante-500/50 focus:ring-1 focus:ring-avante-500/25 transition-colors"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Required Service *</label>
                <select
                  required
                  className="w-full px-4 py-3 bg-navy-800/50 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-avante-500/50 focus:ring-1 focus:ring-avante-500/25 transition-colors appearance-none"
                >
                  <option value="">Select a service</option>
                  {serviceOptions.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Number of Technicians *</label>
                <input
                  type="number"
                  required
                  min="1"
                  max="50"
                  placeholder="1"
                  className="w-full px-4 py-3 bg-navy-800/50 border border-white/10 rounded-lg text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-avante-500/50 focus:ring-1 focus:ring-avante-500/25 transition-colors"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Preferred Date</label>
                <input
                  type="date"
                  className="w-full px-4 py-3 bg-navy-800/50 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-avante-500/50 focus:ring-1 focus:ring-avante-500/25 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Project Urgency *</label>
                <select
                  required
                  className="w-full px-4 py-3 bg-navy-800/50 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-avante-500/50 focus:ring-1 focus:ring-avante-500/25 transition-colors appearance-none"
                >
                  <option value="">Select urgency</option>
                  {urgencyOptions.map((u) => (
                    <option key={u} value={u}>{u}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Project Description *</label>
              <textarea
                rows={4}
                required
                placeholder="Describe your project requirements..."
                className="w-full px-4 py-3 bg-navy-800/50 border border-white/10 rounded-lg text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-avante-500/50 focus:ring-1 focus:ring-avante-500/25 transition-colors resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Additional Requirements</label>
              <textarea
                rows={3}
                placeholder="Any additional details or requirements..."
                className="w-full px-4 py-3 bg-navy-800/50 border border-white/10 rounded-lg text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-avante-500/50 focus:ring-1 focus:ring-avante-500/25 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-4 bg-avante-500 hover:bg-avante-400 disabled:bg-avante-500/50 text-white font-semibold rounded-lg transition-all hover:shadow-lg hover:shadow-avante-500/25 disabled:cursor-not-allowed"
            >
              {loading ? "Submitting..." : "Submit Technician Request"}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
