import Link from "next/link";
import { Wrench, ShieldCheck } from "lucide-react";
import { CATEGORIES } from "@/lib/tools-registry";
import { SITE_NAME } from "@/lib/site-config";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-5">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-sm shadow-indigo-600/20">
                <Wrench className="h-4 w-4" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">
                {SITE_NAME}
              </span>
            </Link>
            <p className="text-xs text-slate-600 leading-relaxed max-w-sm">
              Free, private, in-browser online tools and calculators. From percentage and mortgage math to client-side document processing and developer encoders, your data never leaves your computer.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-600 font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>100% In-Browser Privacy • Zero Server Uploads</span>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
              Categories
            </h4>
            <ul className="space-y-2 text-xs text-slate-600">
              {Object.values(CATEGORIES).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/#${cat.id}`}
                    className="hover:text-indigo-600 transition font-medium"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Tools */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
              Top Calculators
            </h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li>
                <Link
                  href="/tools/finance/percentage-calculator"
                  className="hover:text-indigo-600 transition font-medium"
                >
                  Percentage Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/finance/tip-calculator"
                  className="hover:text-indigo-600 transition font-medium"
                >
                  Tip & Bill Splitter
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/developer/password-generator"
                  className="hover:text-indigo-600 transition font-medium"
                >
                  Secure Password Generator
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/finance/compound-interest-calculator"
                  className="hover:text-indigo-600 transition font-medium"
                >
                  Compound Interest
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/files/image-compressor"
                  className="hover:text-indigo-600 transition font-medium"
                >
                  Image Compressor
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal / Compliance (Essential for Google AdSense & Mediavine) */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
              Trust & Legal Policies
            </h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-indigo-600 transition font-medium"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-indigo-600 transition font-medium"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/cookie-policy"
                  className="hover:text-indigo-600 transition font-medium"
                >
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/disclaimer"
                  className="hover:text-indigo-600 transition font-medium"
                >
                  Disclaimer Notice
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-indigo-600 transition font-medium"
                >
                  About {SITE_NAME}
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-indigo-600 transition font-medium"
                >
                  Contact & Support
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built for maximum speed, privacy, and zero server costs.
          </p>
        </div>
      </div>
    </footer>
  );
}
