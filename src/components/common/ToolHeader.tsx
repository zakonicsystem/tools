"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Copy, Share2, ShieldCheck } from "lucide-react";
import { CATEGORIES } from "@/lib/tools-registry";
import { SITE_NAME, SITE_URL } from "@/lib/site-config";

interface ToolHeaderProps {
  title: string;
  description: string;
  category: "finance" | "developer" | "files" | "creator";
  badge?: string;
}

export default function ToolHeader({
  title,
  description,
  category,
  badge = "100% In-Browser",
}: ToolHeaderProps) {
  const [copied, setCopied] = useState(false);
  const categoryInfo = CATEGORIES[category];
  const toolSchema = { "@context": "https://schema.org", "@type": "WebApplication", name: title, description, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", isAccessibleForFree: true, browserRequirements: "Requires JavaScript", publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL }, url: typeof window !== "undefined" ? window.location.href : SITE_URL };

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="mb-6 border-b border-slate-200 pb-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema) }} />
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All Tools</span>
          <span className="text-slate-300">/</span>
          <span className="capitalize">{categoryInfo?.name || category}</span>
        </Link>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 border border-emerald-200">
            <ShieldCheck className="w-3.5 h-3.5" />
            {badge}
          </span>
          <button
            onClick={handleShare}
            aria-label="Share or copy page link"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5 text-slate-400" />
                <span>Share</span>
              </>
            )}
          </button>
        </div>
      </div>

      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
        {title}
      </h1>
      <p className="mt-2 text-sm text-slate-600 max-w-3xl leading-relaxed">
        {description}
      </p>
    </div>
  );
}
