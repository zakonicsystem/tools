import type { Metadata } from "next";
import { AlertTriangle, ShieldCheck, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Disclaimer & Accuracy Notice - OmniTools",
  description: "Official disclaimers regarding calculator mathematical estimates and informational use.",
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm text-slate-800">
        <div className="flex items-center gap-3 mb-4">
          <div className="rounded-2xl bg-amber-50 p-3 text-amber-600 border border-amber-200">
            <AlertTriangle className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Disclaimer & Terms Notice
            </h1>
            <p className="text-xs text-slate-500">Last Updated: January 1, 2026</p>
          </div>
        </div>

        <section className="space-y-6 text-sm leading-relaxed text-slate-600">
          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">1. Informational & Educational Purposes Only</h2>
            <p>
              All utilities, financial calculators, tax estimators, and developer tools available on OmniTools are provided for educational and general personal estimation purposes only. None of the materials or calculations on this website constitute certified financial, tax, legal, or investment advice.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">2. Financial Calculation Estimates</h2>
            <p>
              Calculators such as the Compound Interest Calculator, Mortgage Payoff Calculator, and Freelance Tax Estimator utilize standard amortization and interest formulas. However, actual loan terms, tax brackets, self-employment liabilities, and bank underwriting formulas vary depending on jurisdiction, individual credit profile, and fluctuating regulatory policies. Always consult a licensed Certified Public Accountant (CPA) or independent financial advisor before executing major loan or investment decisions.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">3. Zero Liability for Document Processing</h2>
            <p>
              OmniTools provides client-side file compression and PDF merging capabilities. While our algorithms strictly respect data integrity, users are encouraged to maintain independent backups of all essential legal, tax, and photographic records. OmniTools is not liable for data loss or corruptions resulting from hardware interruptions.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">4. External Advertising & Partner Links</h2>
            <p>
              OmniTools may contain hyperlinks to third-party merchant partners and sponsors. We do not endorse, warrant, or assume responsibility for the accuracy or practices of external services. Any transaction you enter into with third parties is solely between you and the respective vendor.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

