import { ReactNode } from "react";
import { BookOpen, CheckCircle2, HelpCircle } from "lucide-react";

interface Step {
  title: string;
  desc: string;
}

interface Feature {
  title: string;
  desc: string;
}

interface ToolSEOContentProps {
  toolName: string;
  overview: string;
  steps: Step[];
  features: Feature[];
  technicalDetails?: ReactNode;
  useCases?: string[];
}

export default function ToolSEOContent({
  toolName,
  overview,
  steps,
  features,
  technicalDetails,
  useCases,
}: ToolSEOContentProps) {
  return (
    <section className="mt-12 space-y-10 border-t border-slate-200 pt-10 text-slate-800">
      {/* Overview */}
      <article className="prose max-w-none">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-indigo-500" />
          About {toolName}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          {overview}
        </p>
      </article>

      {/* How It Works (Numbered Steps) */}
      <div>
        <h3 className="text-lg font-bold text-slate-900 mb-4">
          How to Use the {toolName}
        </h3>
        <div className="grid gap-4 sm:grid-cols-3">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="relative rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="mb-2 flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                  {idx + 1}
                </span>
                <h4 className="text-sm font-semibold text-slate-900">
                  {step.title}
                </h4>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Key Features / Benefits */}
      <div>
        <h3 className="text-lg font-bold text-slate-900 mb-4">
          Key Features & Benefits
        </h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              <div>
                <h4 className="text-sm font-medium text-slate-900">
                  {feat.title}
                </h4>
                <p className="mt-0.5 text-xs text-slate-600">
                  {feat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Optional Technical details / Formula explanation */}
      {technicalDetails && (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <h3 className="text-base font-bold text-slate-900 mb-2">
            Formulas & Technical Breakdown
          </h3>
          <div className="text-xs leading-relaxed text-slate-600">
            {technicalDetails}
          </div>
        </div>
      )}

      {/* Practical Use Cases */}
      {useCases && useCases.length > 0 && (
        <div>
          <h3 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-slate-400" />
            Common Use Cases
          </h3>
          <ul className="grid gap-2 sm:grid-cols-2 text-xs text-slate-600">
            {useCases.map((useCase, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                <span>{useCase}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
