import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Zap, Heart, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us - OmniTools",
  description: "Learn about the mission, architecture, and values behind OmniTools.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="prose max-w-none text-slate-800">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-3">
          About OmniTools
        </h1>
        <p className="text-base text-slate-600 leading-relaxed mb-8">
          OmniTools was founded with a singular mission: to provide the web&apos;s fastest, cleanest, and most private collection of digital utilities.
        </p>

        <div className="grid gap-6 sm:grid-cols-2 mb-10">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <ShieldCheck className="h-6 w-6 text-emerald-500 mb-2" />
            <h3 className="text-base font-bold text-slate-900 mb-1">
              Privacy by Design
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              We leverage modern browser technologies like WebAssembly and client-side JavaScript so your files, tokens, and calculations never leave your computer.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <Zap className="h-6 w-6 text-indigo-500 mb-2" />
            <h3 className="text-base font-bold text-slate-900 mb-1">
              Zero Bloat, Zero Delay
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              No account creation, no waitlists, and no paywalls. Instant results as you type or drop your files.
            </p>
          </div>
        </div>

        <h2 className="text-xl font-bold text-slate-900 mb-3">
          What We Build
        </h2>
        <ul className="space-y-2 text-sm text-slate-600 mb-8">
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span><strong>Finance:</strong> Compound growth, mortgage early payoff, and freelance tax calculations.</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0" />
            <span><strong>Developer:</strong> JSON to TypeScript generators, regex test environments, and token decoders.</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
            <span><strong>Privacy Files:</strong> In-browser image compressor and PDF joining utilities.</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0" />
            <span><strong>Creator:</strong> Character counting, aspect-ratio croppers, and custom QR code builders.</span>
          </li>
        </ul>

        <div className="rounded-2xl bg-slate-900 text-white p-6">
          <h3 className="text-base font-bold mb-2">Have a Tool Suggestion or Question?</h3>
          <p className="text-xs text-slate-300 mb-4">
            We are constantly expanding our collection based on what our users need. Let us know what you want to see built next.
          </p>
          <Link
            href="/contact"
            className="inline-flex rounded-xl bg-white px-4 py-2 text-xs font-semibold text-slate-900 hover:bg-slate-100 transition"
          >
            Contact the Team
          </Link>
        </div>
      </div>
    </div>
  );
}

