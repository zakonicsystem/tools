import type { Metadata } from "next";
import Link from "next/link";
import { Cookie, ShieldCheck, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Cookie Policy - OmniTools",
  description: "Learn how OmniTools uses cookies and how you can manage your preferences.",
};

export default function CookiePolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm text-slate-800">
        <div className="flex items-center gap-3 mb-4">
          <div className="rounded-2xl bg-amber-50 p-3 text-amber-600 border border-amber-200">
            <Cookie className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Cookie Policy
            </h1>
            <p className="text-xs text-slate-500">Last Updated: January 1, 2026</p>
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 mb-8">
          <h3 className="text-sm font-bold text-emerald-800 flex items-center gap-2 mb-1">
            <ShieldCheck className="h-4 w-4" />
            Zero Invasive Tracking
          </h3>
          <p className="text-xs text-emerald-700 leading-relaxed">
            OmniTools does not track your keystrokes, personal calculation data, uploaded documents, or passwords. All file conversions and computations execute purely inside your browser sandbox.
          </p>
        </div>

        <section className="space-y-6 text-sm leading-relaxed text-slate-600">
          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">1. What Are Cookies?</h2>
            <p>
              Cookies are small text files stored on your computer or mobile device when you browse websites. They help websites remember your device and provide smoother navigation and personalized functionality.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">2. How We Use Cookies</h2>
            <p>OmniTools uses cookies for the following legitimate purposes:</p>
            <ul className="mt-3 space-y-2">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
                <span><strong>Essential Preferences:</strong> Remembering basic UI states like light mode and recent tool settings locally on your machine.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
                <span><strong>Analytics & Performance:</strong> Aggregated, anonymous traffic telemetry to monitor server uptime, detect bugs, and measure popular tools without tracking individuals.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
                <span><strong>Third-Party Advertising (Google AdSense):</strong> Google and accredited advertising partners use cookies to serve non-intrusive advertisements based on general browsing interests.</span>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">3. Google DoubleClick & AdSense Cookies</h2>
            <p>
              Google is a third-party advertising vendor on our site. Google uses cookies, known as DoubleClick cookies, to display ads to our site visitors based on their visit to www.omnitoolshub.com and other sites on the web.
            </p>
            <p className="mt-2 text-xs text-slate-500">
              You can opt out of personalized Google advertising cookies by visiting{" "}
              <Link
                href="https://www.google.com/settings/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 font-semibold underline"
              >
                Google Ads Settings
              </Link>{" "}
              or through the Digital Advertising Alliance at{" "}
              <Link
                href="https://optout.aboutads.info"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 font-semibold underline"
              >
                aboutads.info
              </Link>.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">4. How to Control or Disable Cookies</h2>
            <p>
              Most web browsers (Google Chrome, Mozilla Firefox, Apple Safari, Microsoft Edge) automatically accept cookies but allow you to modify your browser settings to block or delete cookies at any time. If you choose to disable cookies, our tools will still work completely normally because calculations execute client-side.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">5. Updates to This Policy</h2>
            <p>
              We may revise this Cookie Policy periodically to reflect technological or legal updates. Any modifications will be posted directly to this page.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

