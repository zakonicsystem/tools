import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service - OmniTools",
  description: "Terms and conditions for utilizing OmniTools web services and calculators.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="prose max-w-none text-slate-800">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-2">
          Terms of Service
        </h1>
        <p className="text-xs text-slate-500 mb-8">
          Last Updated: January 1, 2026
        </p>

        <section className="space-y-6 text-sm leading-relaxed">
          <h2 className="text-lg font-bold text-slate-900">1. Acceptance of Terms</h2>
          <p>
            By accessing or using OmniTools, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you must not use our website or tools.
          </p>

          <h2 className="text-lg font-bold text-slate-900">2. Use License & Disclaimer</h2>
          <p>
            All tools and calculators provided on OmniTools are for informational, educational, and productivity purposes. While we strive for absolute accuracy in our financial and mathematical calculators, financial results should not be construed as professional accounting, tax, or legal advice. Always consult a licensed professional before making major financial commitments.
          </p>

          <h2 className="text-lg font-bold text-slate-900">3. Intellectual Property</h2>
          <p>
            The software, design, logo, algorithms, and original content on OmniTools remain the property of OmniTools. You retain full ownership and copyright of any text, images, or documents you process through our client-side tools.
          </p>

          <h2 className="text-lg font-bold text-slate-900">4. Limitation of Liability</h2>
          <p>
            In no event shall OmniTools or its owners be liable for any indirect, incidental, or consequential damages resulting from the use or inability to use our tools.
          </p>
        </section>
      </div>
    </div>
  );
}

