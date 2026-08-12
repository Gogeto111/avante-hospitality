"use client";

import { useState } from "react";
import { CheckCircle } from "lucide-react";

const skillOptions = [
  "WiFi Installation",
  "Network Hardware",
  "Structured Cabling",
  "Server Installation",
  "IT Troubleshooting",
  "Wireless Site Surveys",
  "Network Configuration",
  "Fiber Optics",
];

const projectTypes = [
  "WiFi Access Point Installation",
  "Network Hardware Installation",
  "Hotel IT Troubleshooting",
  "Wireless Site Surveys",
  "Network Infrastructure Deployment",
  "Enterprise WiFi Optimization",
  "Server & Infrastructure Support",
  "Structured Cabling Solutions",
];

export default function JoinTechnicianPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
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
          <h1 className="text-3xl font-bold text-white mb-4">Application Submitted</h1>
          <p className="text-gray-400 leading-relaxed mb-8">
            Thank you for your interest in joining Avante Hospitality. Our team will review your application and contact you.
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
            Join Us
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Join as a <span className="text-gradient">Technician</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Avante Hospitality works with skilled field technicians for hospitality technology deployments. Apply to join our network.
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
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Email *</label>
                <input
                  type="email"
                  required
                  placeholder="you@email.com"
                  className="w-full px-4 py-3 bg-navy-800/50 border border-white/10 rounded-lg text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-avante-500/50 focus:ring-1 focus:ring-avante-500/25 transition-colors"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Phone *</label>
                <input
                  type="tel"
                  required
                  placeholder="+1 (555) 000-0000"
                  className="w-full px-4 py-3 bg-navy-800/50 border border-white/10 rounded-lg text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-avante-500/50 focus:ring-1 focus:ring-avante-500/25 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">City *</label>
                <input
                  type="text"
                  required
                  placeholder="City"
                  className="w-full px-4 py-3 bg-navy-800/50 border border-white/10 rounded-lg text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-avante-500/50 focus:ring-1 focus:ring-avante-500/25 transition-colors"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">State</label>
                <input
                  type="text"
                  placeholder="State / Province"
                  className="w-full px-4 py-3 bg-navy-800/50 border border-white/10 rounded-lg text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-avante-500/50 focus:ring-1 focus:ring-avante-500/25 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Country *</label>
                <input
                  type="text"
                  required
                  placeholder="Country"
                  className="w-full px-4 py-3 bg-navy-800/50 border border-white/10 rounded-lg text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-avante-500/50 focus:ring-1 focus:ring-avante-500/25 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Technical Skills *</label>
              <div className="grid grid-cols-2 gap-2">
                {skillOptions.map((skill) => (
                  <label key={skill} className="flex items-center gap-2 p-3 rounded-lg bg-navy-800/30 border border-white/5 hover:border-white/10 cursor-pointer transition-colors">
                    <input type="checkbox" className="w-4 h-4 rounded border-white/20 bg-navy-800 text-avante-500 focus:ring-avante-500/25" />
                    <span className="text-sm text-gray-300">{skill}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Years of Experience *</label>
                <input
                  type="number"
                  required
                  min="1"
                  max="40"
                  placeholder="5"
                  className="w-full px-4 py-3 bg-navy-800/50 border border-white/10 rounded-lg text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-avante-500/50 focus:ring-1 focus:ring-avante-500/25 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Availability *</label>
                <select
                  required
                  className="w-full px-4 py-3 bg-navy-800/50 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-avante-500/50 focus:ring-1 focus:ring-avante-500/25 transition-colors appearance-none"
                >
                  <option value="">Select availability</option>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contract">Contract</option>
                  <option value="Flexible">Flexible</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Certifications</label>
              <input
                type="text"
                placeholder="CCNA, CWNA, CompTIA Network+, etc."
                className="w-full px-4 py-3 bg-navy-800/50 border border-white/10 rounded-lg text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-avante-500/50 focus:ring-1 focus:ring-avante-500/25 transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Preferred Project Types</label>
              <div className="grid grid-cols-2 gap-2">
                {projectTypes.map((type) => (
                  <label key={type} className="flex items-center gap-2 p-3 rounded-lg bg-navy-800/30 border border-white/5 hover:border-white/10 cursor-pointer transition-colors">
                    <input type="checkbox" className="w-4 h-4 rounded border-white/20 bg-navy-800 text-avante-500 focus:ring-avante-500/25" />
                    <span className="text-sm text-gray-300">{type}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Resume Upload</label>
              <div className="border-2 border-dashed border-white/10 rounded-lg p-8 text-center hover:border-avante-500/30 transition-colors cursor-pointer">
                <p className="text-gray-400 text-sm mb-2">Click to upload or drag and drop</p>
                <p className="text-gray-500 text-xs">PDF, DOC, or DOCX (max 5MB)</p>
                <input type="file" accept=".pdf,.doc,.docx" className="hidden" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-4 bg-avante-500 hover:bg-avante-400 disabled:bg-avante-500/50 text-white font-semibold rounded-lg transition-all hover:shadow-lg hover:shadow-avante-500/25 disabled:cursor-not-allowed"
            >
              {loading ? "Submitting..." : "Apply as a Technician"}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
