import Link from "next/link";
import { SITE_CONFIG } from "@/lib/utils";
import { Mail, MapPin, ArrowUpRight } from "lucide-react";

const footerCompany = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Coverage", href: "/coverage" },
];

const footerSolutions = [
  { label: "WiFi Installation", href: "/services#wifi-access-point-installation" },
  { label: "Network Installation", href: "/services#network-hardware-installation" },
  { label: "IT Troubleshooting", href: "/services#hotel-it-troubleshooting" },
  { label: "Site Surveys", href: "/services#wireless-site-surveys" },
  { label: "Infrastructure Support", href: "/services#network-infrastructure-deployment" },
];

export default function Footer() {
  return (
    <footer className="relative bg-navy-900 border-t border-white/[0.04]">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-avante-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 bg-gradient-to-br from-avante-500 to-avante-600 rounded-xl flex items-center justify-center font-bold text-white text-lg shadow-lg shadow-avante-500/15">
                A
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-white font-semibold text-lg tracking-tight">Avante</span>
                <span className="text-gray-500 text-[9px] tracking-[0.25em] uppercase font-medium">Hospitality</span>
              </div>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs mb-6">
              Global field technicians for hospitality technology. Reliable on-site deployment and technical support worldwide.
            </p>
            <div className="flex items-center gap-2 text-gray-600 text-xs">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Available for new projects
            </div>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-semibold text-xs uppercase tracking-[0.15em] mb-5">Company</h3>
            <ul className="space-y-3">
              {footerCompany.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="group flex items-center gap-1 text-gray-500 text-sm hover:text-avante-400 transition-colors duration-300">
                    {link.label}
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-semibold text-xs uppercase tracking-[0.15em] mb-5">Solutions</h3>
            <ul className="space-y-3">
              {footerSolutions.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="group flex items-center gap-1 text-gray-500 text-sm hover:text-avante-400 transition-colors duration-300">
                    {link.label}
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-semibold text-xs uppercase tracking-[0.15em] mb-5">Contact</h3>
            <ul className="space-y-4">
              <li>
                <a href={`mailto:${SITE_CONFIG.email}`} className="flex items-start gap-3 text-gray-500 text-sm hover:text-avante-400 transition-colors duration-300 group">
                  <div className="w-8 h-8 rounded-lg bg-white/[0.03] flex items-center justify-center shrink-0 group-hover:bg-avante-500/10 transition-colors duration-300">
                    <Mail size={14} className="text-gray-500 group-hover:text-avante-400 transition-colors" />
                  </div>
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-gray-500 text-sm">
                  <div className="w-8 h-8 rounded-lg bg-white/[0.03] flex items-center justify-center shrink-0">
                    <MapPin size={14} className="text-gray-500" />
                  </div>
                  {SITE_CONFIG.address}
                </div>
              </li>
            </ul>
            <div className="mt-6 pt-4 border-t border-white/[0.04] space-y-1">
              <p className="text-gray-600 text-xs font-mono">PAN: {SITE_CONFIG.pan}</p>
              <p className="text-gray-600 text-xs font-mono">TAN: {SITE_CONFIG.tan}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.04]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs">
            &copy; {new Date().getFullYear()} Avante Hospitality. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="text-gray-600 text-xs hover:text-gray-400 transition-colors duration-300">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-gray-600 text-xs hover:text-gray-400 transition-colors duration-300">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
