"use client";

import { useState, useRef } from "react";
import ToolHeader from "@/components/common/ToolHeader";
import ToolSEOContent from "@/components/common/ToolSEOContent";
import ToolFAQ, { FAQItem } from "@/components/common/ToolFAQ";
import AdSlot from "@/components/ads/AdSlot";
import { Smartphone, UploadCloud, Monitor, Check } from "lucide-react";

interface AspectPreset {
  platform: string;
  name: string;
  ratio: string;
  aspectClass: string;
  dimensions: string;
}

const PRESETS: AspectPreset[] = [
  { platform: "YouTube", name: "Video Thumbnail", ratio: "16:9", aspectClass: "aspect-video", dimensions: "1280 × 720 px" },
  { platform: "Instagram", name: "Square Post", ratio: "1:1", aspectClass: "aspect-square", dimensions: "1080 × 1080 px" },
  { platform: "Instagram", name: "Portrait / Feed", ratio: "4:5", aspectClass: "aspect-[4/5]", dimensions: "1080 × 1350 px" },
  { platform: "TikTok / Reels", name: "Full Screen Story / Shorts", ratio: "9:16", aspectClass: "aspect-[9/16]", dimensions: "1080 × 1920 px" },
  { platform: "Twitter / X", name: "Header Banner", ratio: "3:1", aspectClass: "aspect-[3/1]", dimensions: "1500 × 500 px" },
];

export default function SocialAspectRatioPage() {
  const [selectedPreset, setSelectedPreset] = useState<AspectPreset>(PRESETS[0]);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageUrl(URL.createObjectURL(file));
    }
  };

  const faqs: FAQItem[] = [
    {
      question: "Why is aspect ratio critical for social media engagement?",
      answer:
        "Platforms like Instagram and TikTok prioritize vertical formats (4:5 and 9:16) because they occupy 100% of the mobile screen, delivering significantly higher view-through rates than landscape 16:9 photos.",
    },
    {
      question: "What is the recommended size for a YouTube thumbnail?",
      answer:
        "YouTube requires a 16:9 aspect ratio with a minimum resolution of 1280 × 720 pixels under 2MB.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <ToolHeader
        title="Social Media Aspect Ratio Previewer"
        description="Test how your graphics and photos crop across YouTube, TikTok, Instagram, and Twitter aspect ratios."
        category="creator"
      />

      <AdSlot type="leaderboard" slotId="creator-aspect-top" />

      <div className="my-8 grid gap-8 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm lg:grid-cols-12">
        {/* Preset Selector */}
        <div className="space-y-4 lg:col-span-5">
          <h2 className="text-base font-bold text-slate-900">
            Select Platform Format
          </h2>

          <div className="space-y-2">
            {PRESETS.map((p) => {
              const isSelected = selectedPreset.name === p.name && selectedPreset.platform === p.platform;
              return (
                <button
                  key={p.platform + p.name}
                  onClick={() => setSelectedPreset(p)}
                  className={`flex w-full items-center justify-between rounded-xl border p-3 text-left transition ${
                    isSelected
                      ? "border-indigo-600 bg-indigo-50/70 text-indigo-950"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold">{p.platform}</span>
                      <span className="text-[11px] text-slate-400">• {p.name}</span>
                    </div>
                    <span className="text-[11px] text-slate-500">{p.dimensions}</span>
                  </div>

                  <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-600">
                    {p.ratio}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="pt-2">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full flex items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 py-3 text-xs font-semibold text-slate-700 hover:border-indigo-500"
            >
              <UploadCloud className="h-4 w-4 text-indigo-500" />
              <span>{imageUrl ? "Upload Different Photo" : "Upload Test Image"}</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>
        </div>

        {/* Live Frame Preview */}
        <div className="flex flex-col items-center justify-center rounded-2xl bg-slate-100 p-6 lg:col-span-7">
          <div className="w-full max-w-sm">
            <div className="mb-2 flex items-center justify-between text-xs text-slate-500">
              <span>{selectedPreset.platform} ({selectedPreset.ratio})</span>
              <span>{selectedPreset.dimensions}</span>
            </div>

            <div
              className={`relative overflow-hidden rounded-2xl border-2 border-indigo-500 bg-slate-900 shadow-2xl flex items-center justify-center ${selectedPreset.aspectClass}`}
            >
              {imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={imageUrl}
                  alt="Social Crop Preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="p-6 text-center text-white/70">
                  <Smartphone className="mx-auto h-8 w-8 mb-2 opacity-60" />
                  <p className="text-xs font-medium">No Image Uploaded</p>
                  <p className="text-[10px] text-white/40 mt-1">Upload a photo to see exact aspect framing</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <ToolSEOContent
        toolName="Social Media Aspect Ratio Previewer"
        overview="Never get important text or faces cropped out of your Instagram feeds or YouTube thumbnails. Test your creative assets across standard dimensions before publishing."
        steps={[
          { title: "Choose Social Platform", desc: "Select YouTube, Instagram, TikTok, or Twitter." },
          { title: "Upload Graphic", desc: "Upload your high-res design asset from your phone or desktop." },
          { title: "Verify Safe Zones", desc: "Ensure your primary focal points fit comfortably inside the frame." },
        ]}
        features={[
          { title: "Multi-Platform Dimensions", desc: "Up to date with 2026 social media aspect standards." },
          { title: "Zero Compression Loss", desc: "Pre-evaluates framing without modifying original files." },
        ]}
      />

      <ToolFAQ items={faqs} toolName="Social Aspect Ratios" />

      <AdSlot type="in-content" slotId="creator-aspect-bottom" />
    </div>
  );
}

