import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Avante Hospitality - How we collect, use, and protect your information.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-24">
      <section className="section-padding relative bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-gray-400">Last updated: January 2026</p>
        </div>
      </section>

      <section className="section-padding relative">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-invert max-w-none space-y-8">
            <div>
              <h2 className="text-xl font-bold text-white mb-3">1. Information We Collect</h2>
              <p className="text-gray-400 leading-relaxed">
                We collect information you provide directly to us, such as when you fill out a contact form, request a technician, apply to join our network, or otherwise communicate with us. This may include your name, email address, phone number, company name, project details, and any other information you choose to provide.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-3">2. How We Use Your Information</h2>
              <p className="text-gray-400 leading-relaxed">
                We use the information we collect to respond to your inquiries, process your requests, provide our services, communicate with you about projects and opportunities, and improve our website and services. We do not sell your personal information to third parties.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-3">3. Information Sharing</h2>
              <p className="text-gray-400 leading-relaxed">
                We may share your information with trusted service providers who assist us in operating our website and conducting our business, subject to confidentiality obligations. We may also disclose your information as required by law or to protect our rights.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-3">4. Data Security</h2>
              <p className="text-gray-400 leading-relaxed">
                We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-3">5. Cookies</h2>
              <p className="text-gray-400 leading-relaxed">
                Our website may use cookies and similar technologies to enhance your experience. You can control cookie settings through your browser preferences. Disabling cookies may affect certain functionality of the website.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-3">6. Your Rights</h2>
              <p className="text-gray-400 leading-relaxed">
                You have the right to access, correct, or delete your personal information. To exercise these rights, please contact us at contact@avantehospitality.com.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-3">7. Changes to This Policy</h2>
              <p className="text-gray-400 leading-relaxed">
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page with an updated effective date.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-3">8. Contact Us</h2>
              <p className="text-gray-400 leading-relaxed">
                If you have any questions about this Privacy Policy, please contact us at contact@avantehospitality.com or at our address: 1740 FF, Sector-32, Karnal, Haryana 132001, India.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
