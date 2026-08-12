import type { Metadata } from "next";
import About from "@/components/About";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Avante Hospitality - a field services provider focused on delivering qualified technicians for hospitality technology deployments worldwide.",
};

export default function AboutPage() {
  return (
    <div className="pt-24">
      {/* Hero banner */}
      <section className="section-padding relative bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 text-xs font-medium tracking-wider uppercase text-avante-400 bg-avante-500/10 border border-avante-500/20 rounded-full mb-6">
            About Us
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            About <span className="text-gradient">Avante</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            A field services provider focused on delivering qualified technicians for hospitality technology deployments.
          </p>
        </div>
      </section>

      <About />

      {/* Mission section */}
      <section className="section-padding relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Our Mission</h2>
              <p className="text-gray-400 leading-relaxed mb-4">
                Avante Hospitality exists to bridge the gap between hospitality technology providers and on-site technical execution. We understand that deploying WiFi networks, installing infrastructure, and resolving IT issues in hospitality environments requires specialized skills and reliable execution.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Our mission is to provide a dependable network of skilled field technicians who can be deployed quickly and efficiently, enabling hospitality technology companies to scale their operations without the overhead of maintaining large in-house field teams.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Our Approach</h2>
              <p className="text-gray-400 leading-relaxed mb-4">
                We take a structured approach to every engagement. From understanding project requirements to matching the right technician, from on-site execution to final reporting — every step is designed to deliver consistent, quality results.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Whether it&apos;s a single access point installation or a multi-property network deployment, Avante Hospitality brings the same level of professionalism and technical rigor to every project.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding relative bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">Our Values</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Technical Excellence",
                description: "We maintain high standards for technical skills and project execution quality.",
              },
              {
                title: "Reliability",
                description: "Consistent, dependable service delivery across every engagement and location.",
              },
              {
                title: "Scalability",
                description: "Flexible staffing solutions that grow with your project requirements.",
              },
              {
                title: "Transparency",
                description: "Clear communication and honest reporting throughout every project lifecycle.",
              },
              {
                title: "Industry Focus",
                description: "Deep understanding of hospitality technology environments and requirements.",
              },
              {
                title: "Global Mindset",
                description: "Ready to support projects across regions with localized technical expertise.",
              },
            ].map((value) => (
              <div key={value.title} className="p-6 rounded-xl glass-light">
                <h3 className="text-white font-semibold text-lg mb-3">{value.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
