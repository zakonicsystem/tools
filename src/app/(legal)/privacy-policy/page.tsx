import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy - OmniTools",
  description: "Learn how OmniTools protects your privacy with client-side, zero-upload processing.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="prose max-w-none text-slate-800">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-2">
          Privacy Policy
        </h1>
        <p className="text-xs text-slate-500 mb-8">
          Last Updated: January 1, 2026
        </p>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 mb-8">
          <h3 className="text-sm font-bold text-emerald-800 mb-1">
            Our Core Privacy Guarantee: 100% Client-Side Processing
          </h3>
          <p className="text-xs text-emerald-700">
            Unlike many online converters and calculators, OmniTools executes your files, calculations, passwords, and JSON tokens directly within your web browser. <strong>Your files and data are never uploaded to, viewed by, or saved on our servers.</strong>
          </p>
        </div>

        <section className="space-y-6 text-sm leading-relaxed">
          <h2 className="text-lg font-bold text-slate-900">1. Information We Collect</h2>
          <p>
            When you visit OmniTools, we do not require you to create an account or provide personal identification information to access our calculators and tools. We may receive non-personally identifiable technical information such as browser type, device type, language preference, and referral URL for performance monitoring.
          </p>

          <h2 className="text-lg font-bold text-slate-900">2. Local Browser Processing (Zero-Server Architecture)</h2>
          <p>
            All document operations (e.g., PDF merging, image compression), cryptographic operations (JWT decoding, Base64/Hash generation), and financial computations take place locally using JavaScript and WebAssembly on your device.
          </p>

          <h2 className="text-lg font-bold text-slate-900">3. Third-Party Advertising & Cookies (Google AdSense)</h2>
          <p>
            OmniTools uses third-party advertising partners, including Google AdSense and affiliate networks, to serve advertisements when you visit our website. These companies may use cookies and web beacons to collect non-personally identifiable information about your visits to this and other websites to provide advertisements about goods and services of interest to you.
          </p>
          <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600">
            <li>Google, as a third-party vendor, uses cookies to serve ads on OmniTools.</li>
            <li>Google&apos;s use of advertising cookies enables it and its partners to serve ads to users based on their visit to our sites and/or other sites on the Internet.</li>
            <li>Users may opt out of personalized advertising by visiting Google&apos;s Ads Settings (www.google.com/settings/ads) or through www.aboutads.info.</li>
          </ul>

          <h2 className="text-lg font-bold text-slate-900">4. GDPR and CCPA Compliance</h2>
          <p>
            If you are a resident of the European Economic Area (EEA) or California (CCPA), you have the right to access, rectify, or delete any personal data we might hold, as well as the right to opt out of third-party cookie tracking via your browser settings or consent preferences.
          </p>

          <h2 className="text-lg font-bold text-slate-900">5. Changes to this Privacy Policy</h2>
          <p>
            We may update our Privacy Policy periodically. We encourage visitors to frequently check this page for any changes.
          </p>

          <h2 className="text-lg font-bold text-slate-900">6. Contact Us</h2>
          <p>
            If you have any questions or feedback regarding this Privacy Policy, please contact us via our contact page.
          </p>
        </section>
      </div>
    </div>
  );
}

