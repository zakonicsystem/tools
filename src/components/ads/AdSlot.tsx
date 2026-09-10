"use client";

import { useEffect, useRef } from "react";

export type AdSlotType = "leaderboard" | "rectangle" | "sidebar" | "in-content" | "horizontal";

interface AdSlotProps {
  type?: AdSlotType;
  slotId?: string;
  className?: string;
}

export default function AdSlot({
  type = "in-content",
  slotId,
  className = "",
}: AdSlotProps) {
  const adRef = useRef<HTMLDivElement>(null);
  const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

  useEffect(() => {
    if (adsenseClient && typeof window !== "undefined") {
      try {
        // @ts-expect-error adsbygoogle is loaded via external script
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (e) {
        console.error("AdSense error:", e);
      }
    }
  }, [adsenseClient]);

  const typeDimensions: Record<AdSlotType, { label: string; minHeight: string }> = {
    leaderboard: { label: "Leaderboard Ad (728x90)", minHeight: "min-h-[90px]" },
    rectangle: { label: "Medium Rectangle Ad (300x250)", minHeight: "min-h-[250px]" },
    sidebar: { label: "Sticky Sidebar Ad (300x600)", minHeight: "min-h-[600px]" },
    "in-content": { label: "Responsive In-Article Ad", minHeight: "min-h-[100px]" },
    horizontal: { label: "Horizontal Banner Ad (970x90 / 728x90)", minHeight: "min-h-[90px]" },
  };

  const { label, minHeight } = typeDimensions[type] || typeDimensions["in-content"];

  return (
    <div
      ref={adRef}
      className={`my-6 flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-3 text-center text-xs ${minHeight} ${className}`}
    >
      <span className="mb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
        Advertisement
      </span>

      {adsenseClient && slotId ? (
        <ins
          className="adsbygoogle"
          style={{ display: "block", width: "100%" }}
          data-ad-client={adsenseClient}
          data-ad-slot={slotId}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      ) : (
        <div className="flex flex-col items-center justify-center p-2 text-slate-400">
          <div className="flex items-center gap-1.5 font-semibold text-slate-600">
            <svg className="h-4 w-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span>{label}</span>
          </div>
          <p className="mt-0.5 text-[11px] text-slate-400">
            Google AdSense / Mediavine ready slot. Set <code className="font-mono text-slate-600 bg-white px-1 py-0.5 rounded border border-slate-200">NEXT_PUBLIC_ADSENSE_CLIENT_ID</code> in production.
          </p>
        </div>
      )}
    </div>
  );
}
