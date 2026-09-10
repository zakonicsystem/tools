import Link from "next/link";
import {
  BadgeDollarSign,
  Code2,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Zap,
  Lock,
  Flame,
  CheckCircle2,
} from "lucide-react";
import { TOOLS_REGISTRY, CATEGORIES } from "@/lib/tools-registry";
import AdSlot from "@/components/ads/AdSlot";
import { SITE_NAME, SITE_URL, SITE_DESCRIPTION } from "@/lib/site-config";

export default function HomePage() {
  const popularTools = TOOLS_REGISTRY.filter((t) => t.popular);

  const getCategoryTools = (catId: string) => {
    return TOOLS_REGISTRY.filter((t) => t.category === catId);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: SITE_NAME, url: SITE_URL, description: SITE_DESCRIPTION }) }} />
      {/* Light Theme Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-b from-white via-indigo-50/30 to-slate-50/50 px-6 py-16 text-center shadow-sm sm:px-12 sm:py-20">
        <div className="relative z-10 mx-auto max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-3.5 py-1 text-xs font-semibold text-indigo-700 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
            <span>100% In-Browser Privacy • Zero Server Uploads</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Free, Private & Fast{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              Online Utilities
            </span>
          </h1>

          <p className="mt-4 text-sm text-slate-600 sm:text-base leading-relaxed max-w-2xl mx-auto">
            Accurate financial math, password generators, PDF & image optimizers, and developer utilities. Every tool executes purely in your browser with zero data collection.
          </p>

          {/* Value Props */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-slate-600">
            <div className="flex items-center gap-1.5">
              <Zap className="h-4 w-4 text-amber-500" />
              <span>Instant Client-Side Calculations</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Lock className="h-4 w-4 text-emerald-600" />
              <span>Files Never Leave Your Device</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-indigo-600" />
              <span>No Account or Sign-Up Required</span>
            </div>
          </div>
        </div>
      </section>

      {/* Top Leaderboard Ad Slot */}
      <div className="my-8">
        <AdSlot type="leaderboard" slotId="home-leaderboard-top" />
      </div>

      {/* Popular / Trending Tools */}
      <section className="mb-14">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="rounded-xl bg-rose-50 p-2 text-rose-600 border border-rose-100">
              <Flame className="h-5 w-5" />
            </div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900">
              Popular & Trending Tools
            </h2>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {popularTools.map((tool) => (
            <Link
              key={tool.id}
              href={tool.path}
              className="group relative flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-400 hover:shadow-md"
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-100">
                    {tool.category}
                  </span>
                  {tool.badge && (
                    <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
                      {tool.badge}
                    </span>
                  )}
                </div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition">
                  {tool.name}
                </h3>
                <p className="mt-1 text-xs text-slate-500 leading-relaxed line-clamp-2">
                  {tool.description}
                </p>
              </div>

              <div className="mt-4 flex items-center text-xs font-bold text-indigo-600">
                <span>Use Tool Free</span>
                <ArrowRight className="ml-1 h-3.5 w-3.5 transition group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Categorized Tools Sections */}
      {Object.values(CATEGORIES).map((category) => {
        const catTools = getCategoryTools(category.id);
        return (
          <section key={category.id} id={category.id} className="mb-14 scroll-mt-20">
            <div className="mb-4 flex items-center gap-3">
              <div className={`p-2.5 rounded-2xl border ${category.bgLight}`}>
                {category.id === "finance" && <BadgeDollarSign className={`h-5 w-5 ${category.color}`} />}
                {category.id === "developer" && <Code2 className={`h-5 w-5 ${category.color}`} />}
                {category.id === "files" && <ShieldCheck className={`h-5 w-5 ${category.color}`} />}
                {category.id === "creator" && <Sparkles className={`h-5 w-5 ${category.color}`} />}
              </div>
              <div>
                <h2 className="text-xl font-bold tracking-tight text-slate-900">
                  {category.name}
                </h2>
                <p className="text-xs text-slate-500">{category.description}</p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {catTools.map((tool) => (
                <Link
                  key={tool.id}
                  href={tool.path}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-indigo-400 hover:shadow"
                >
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition">
                      {tool.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {tool.description}
                    </p>
                  </div>
                  <div className="mt-3 text-[11px] font-semibold text-slate-400 group-hover:text-indigo-600 flex items-center gap-1">
                    <span>Open Tool</span>
                    <ArrowRight className="h-3 w-3" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        );
      })}

      {/* In-content Responsive Ad Slot */}
      <AdSlot type="in-content" slotId="home-incontent-bottom" />

      {/* Informational SEO Editorial Section */}
      <article className="mt-14 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900 mb-3">
          Why Choose OmniTools?
        </h2>
        <div className="grid gap-6 sm:grid-cols-3 text-xs leading-relaxed text-slate-600">
          <div>
            <h3 className="font-bold text-slate-900 mb-1">100% In-Browser Privacy</h3>
            <p>
              Many online converters and calculators upload user documents, sensitive spreadsheet numbers, or passwords to remote servers. At OmniTools, processing happens entirely on your machine.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-slate-900 mb-1">No Paywalls or Usage Caps</h3>
            <p>
              Perform infinite calculations, compress as many images as you need, and generate complex passwords without monthly subscription limits or email sign-ups.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-slate-900 mb-1">Edge-Optimized Speed</h3>
            <p>
              Built with modern pre-rendered static technology, OmniTools loads instantaneously on desktop and mobile browsers globally.
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}
