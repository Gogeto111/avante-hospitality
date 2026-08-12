import { type ClassValue, clsx } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export const SITE_CONFIG = {
  name: "Avante Hospitality",
  description: "Global field technicians for hospitality technology. WiFi installation, networking, and troubleshooting services worldwide.",
  url: "https://avantehospitality.com",
  email: "contact@avantehospitality.com",
  phone: "+91-184-XXX-XXXX",
  address: "1740 FF, Sector-32, Karnal, Haryana 132001, India",
  pan: "AANCT3628H",
  tan: "RTKT11971B",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Projects", href: "/projects" },
  { label: "Coverage", href: "/coverage" },
  { label: "Contact", href: "/contact" },
] as const;

export const SERVICES = [
  {
    id: 1,
    slug: "wifi-access-point-installation",
    title: "WiFi Access Point Installation",
    description: "Professional installation of wireless access points to ensure strong and reliable connectivity across hotel properties.",
    icon: "Wifi",
  },
  {
    id: 2,
    slug: "network-hardware-installation",
    title: "Network Hardware Installation",
    description: "Installation and setup of network infrastructure hardware including switches, routers, and connectivity equipment.",
    icon: "Router",
  },
  {
    id: 3,
    slug: "hotel-it-troubleshooting",
    title: "Hotel IT Troubleshooting",
    description: "On-site troubleshooting and resolution of IT issues affecting hospitality technology systems.",
    icon: "Wrench",
  },
  {
    id: 4,
    slug: "wireless-site-surveys",
    title: "Wireless Site Surveys",
    description: "Professional wireless surveys to evaluate signal coverage and optimize hotel WiFi performance.",
    icon: "Radio",
  },
  {
    id: 5,
    slug: "network-infrastructure-deployment",
    title: "Network Infrastructure Deployment",
    description: "End-to-end on-site deployment support for hospitality networking infrastructure.",
    icon: "Network",
  },
  {
    id: 6,
    slug: "enterprise-wifi-optimization",
    title: "Enterprise WiFi Optimization",
    description: "Technical deployment and optimization support for high-performance enterprise WiFi environments.",
    icon: "Zap",
  },
  {
    id: 7,
    slug: "server-infrastructure-support",
    title: "Server & Infrastructure Support",
    description: "Reliable on-site support for server and infrastructure installation and maintenance projects.",
    icon: "Server",
  },
  {
    id: 8,
    slug: "structured-cabling-solutions",
    title: "Structured Cabling Solutions",
    description: "Professional cabling, rack setup, and physical network infrastructure support.",
    icon: "Cable",
  },
] as const;

export const PROJECTS = [
  {
    id: 1,
    title: "Network Infrastructure Setup",
    category: "Infrastructure",
    description: "Complete network infrastructure deployment for a multi-property hospitality group, including structured cabling and rack setup.",
  },
  {
    id: 2,
    title: "Enterprise WiFi Optimization",
    category: "WiFi",
    description: "Enterprise-grade WiFi optimization across guest rooms, conference centers, and public areas for seamless connectivity.",
  },
  {
    id: 3,
    title: "Server & Infrastructure Support",
    category: "Infrastructure",
    description: "On-site server installation, configuration, and ongoing infrastructure support for hospitality technology systems.",
  },
  {
    id: 4,
    title: "Structured Cabling Solutions",
    category: "Cabling",
    description: "Professional structured cabling deployment supporting high-speed data and voice networks across hotel properties.",
  },
] as const;

export const HOW_IT_WORKS_STEPS = [
  {
    number: "01",
    title: "Request & Requirement",
    description: "Companies submit project details including location, scope, and urgency.",
  },
  {
    number: "02",
    title: "Technician Assignment",
    description: "We match the right skilled technician based on project needs.",
  },
  {
    number: "03",
    title: "On-Site Execution",
    description: "The technician visits the site and performs installation or troubleshooting.",
  },
  {
    number: "04",
    title: "Completion & Report",
    description: "Work is completed, validated, and reported back to the client.",
  },
] as const;

export const WHY_CHOOSE_US = [
  {
    title: "Cost Efficient Services",
    description: "We provide skilled technicians at optimized cost without compromising quality.",
    icon: "DollarSign",
  },
  {
    title: "Skilled Field Technicians",
    description: "Qualified professionals ready for on-site deployments and installations.",
    icon: "Users",
  },
  {
    title: "Global Coverage",
    description: "Supporting projects across multiple regions with reliable field teams.",
    icon: "Globe",
  },
  {
    title: "Fast Deployment",
    description: "Quick turnaround from request to on-site execution for urgent technical requirements.",
    icon: "Clock",
  },
] as const;
