import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions for Avante Hospitality - Terms governing the use of our website and services.",
};

export default function TermsPage() {
  return (
    <div className="pt-24">
      <section className="section-padding relative bg-navy-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 tracking-tight">
            Terms & Conditions
          </h1>
          <p className="text-gray-400">Last updated: January 2026</p>
        </div>
      </section>

      <section className="section-padding relative">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-invert max-w-none space-y-8">
            <div>
              <h2 className="text-xl font-bold text-white mb-3">1. Acceptance of Terms</h2>
              <p className="text-gray-400 leading-relaxed">
                By accessing and using the Avante Hospitality website, you accept and agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our website.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-3">2. Use of Website</h2>
              <p className="text-gray-400 leading-relaxed">
                This website is intended to provide information about Avante Hospitality and our services. You may use this website for lawful purposes only. You agree not to use this website in any way that could damage, disable, or impair the website.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-3">3. Intellectual Property</h2>
              <p className="text-gray-400 leading-relaxed">
                All content on this website, including text, graphics, logos, and software, is the property of Avante Hospitality and is protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works without our express written permission.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-3">4. Services</h2>
              <p className="text-gray-400 leading-relaxed">
                Information about our services on this website is provided for general informational purposes. Specific service terms, pricing, and availability will be discussed and agreed upon separately for each engagement. Avante Hospitality reserves the right to modify or discontinue services at any time.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-3">5. Limitation of Liability</h2>
              <p className="text-gray-400 leading-relaxed">
                Avante Hospitality shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use this website. We do not warrant that the website will be uninterrupted or error-free.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-3">6. Third-Party Links</h2>
              <p className="text-gray-400 leading-relaxed">
                This website may contain links to third-party websites. We are not responsible for the content or privacy practices of these external sites. Links are provided for convenience only.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-3">7. Governing Law</h2>
              <p className="text-gray-400 leading-relaxed">
                These Terms and Conditions are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in Karnal, Haryana, India.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-3">8. Changes to Terms</h2>
              <p className="text-gray-400 leading-relaxed">
                We reserve the right to update these Terms and Conditions at any time. Changes will be posted on this page with an updated effective date. Your continued use of the website after changes are posted constitutes acceptance of the updated terms.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-3">9. Contact</h2>
              <p className="text-gray-400 leading-relaxed">
                For questions about these Terms and Conditions, please contact us at contact@avantehospitality.com.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
