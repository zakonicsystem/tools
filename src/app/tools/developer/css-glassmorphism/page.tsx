"use client";

import { useState } from "react";
import ToolHeader from "@/components/common/ToolHeader";
import ToolSEOContent from "@/components/common/ToolSEOContent";
import ToolFAQ, { FAQItem } from "@/components/common/ToolFAQ";
import AdSlot from "@/components/ads/AdSlot";
import { Copy, Check, Layers, Sparkles } from "lucide-react";

export default function GlassmorphismPage() {
  const [blur, setBlur] = useState(16);
  const [opacity, setOpacity] = useState(25);
  const [borderOpacity, setBorderOpacity] = useState(20);
  const [borderRadius, setBorderRadius] = useState(24);
  const [colorMode, setColorMode] = useState<"white" | "black">("white");
  const [copied, setCopied] = useState(false);

  const baseRgb = colorMode === "white" ? "255, 255, 255" : "0, 0, 0";
  const cssCode = `/* Glassmorphism CSS */
background: rgba(${baseRgb}, ${opacity / 100});
backdrop-filter: blur(${blur}px);
-webkit-backdrop-filter: blur(${blur}px);
border-radius: ${borderRadius}px;
border: 1px solid rgba(${baseRgb}, ${borderOpacity / 100});
box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.15);`;

  const tailwindClasses = `bg-${colorMode === "white" ? "white" : "black"}/[0.${opacity}] backdrop-blur-[${blur}px] rounded-[${borderRadius}px] border border-${colorMode === "white" ? "white" : "black"}/[0.${borderOpacity}] shadow-lg`;

  const handleCopy = () => {
    navigator.clipboard.writeText(cssCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const faqs: FAQItem[] = [
    {
      question: "What is CSS Glassmorphism?",
      answer:
        "Glassmorphism is a modern UI design trend that creates a frosted-glass translucent effect using the CSS `backdrop-filter: blur()` property layered over vibrant gradients and images.",
    },
    {
      question: "Does backdrop-filter work in all modern browsers?",
      answer:
        "Yes, `backdrop-filter` is supported across Chrome, Safari, Edge, and Firefox. Including `-webkit-backdrop-filter` ensures backwards compatibility on iOS Safari.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <ToolHeader
        title="CSS Glassmorphism & Frosted Glass Generator"
        description="Design modern frosted-glass cards, modals, and navigation bars with real-time preview and export pure CSS or Tailwind CSS."
        category="developer"
      />

      <AdSlot type="leaderboard" slotId="dev-glass-top" />

      <div className="my-8 grid gap-8 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm lg:grid-cols-12">
        {/* Controls */}
        <div className="space-y-5 lg:col-span-5">
          <h2 className="text-base font-bold text-slate-900">
            Glass Properties
          </h2>

          <div>
            <label className="mb-1 flex justify-between text-xs font-medium text-slate-700">
              <span>Backdrop Blur</span>
              <span>{blur}px</span>
            </label>
            <input
              type="range"
              min="0"
              max="40"
              value={blur}
              onChange={(e) => setBlur(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </div>

          <div>
            <label className="mb-1 flex justify-between text-xs font-medium text-slate-700">
              <span>Background Opacity</span>
              <span>{opacity}%</span>
            </label>
            <input
              type="range"
              min="5"
              max="95"
              value={opacity}
              onChange={(e) => setOpacity(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </div>

          <div>
            <label className="mb-1 flex justify-between text-xs font-medium text-slate-700">
              <span>Border Opacity</span>
              <span>{borderOpacity}%</span>
            </label>
            <input
              type="range"
              min="0"
              max="80"
              value={borderOpacity}
              onChange={(e) => setBorderOpacity(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </div>

          <div>
            <label className="mb-1 flex justify-between text-xs font-medium text-slate-700">
              <span>Border Radius</span>
              <span>{borderRadius}px</span>
            </label>
            <input
              type="range"
              min="0"
              max="48"
              value={borderRadius}
              onChange={(e) => setBorderRadius(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Glass Tint
            </label>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setColorMode("white")}
                className={`flex-1 rounded-xl border py-2 text-xs font-semibold transition ${
                  colorMode === "white"
                    ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                    : "border-slate-200 text-slate-600"
                }`}
              >
                Light Frost
              </button>
              <button
                type="button"
                onClick={() => setColorMode("black")}
                className={`flex-1 rounded-xl border py-2 text-xs font-semibold transition ${
                  colorMode === "black"
                    ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                    : "border-slate-200 text-slate-600"
                }`}
              >
                Dark Frost
              </button>
            </div>
          </div>
        </div>

        {/* Live Interactive Preview */}
        <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-tr from-violet-600 via-pink-500 to-amber-400 p-8 lg:col-span-7">
          <div className="flex min-h-[220px] items-center justify-center">
            {/* The Glass Element */}
            <div
              style={{
                background: `rgba(${baseRgb}, ${opacity / 100})`,
                backdropFilter: `blur(${blur}px)`,
                WebkitBackdropFilter: `blur(${blur}px)`,
                borderRadius: `${borderRadius}px`,
                border: `1px solid rgba(${baseRgb}, ${borderOpacity / 100})`,
                boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.2)",
              }}
              className="w-full max-w-sm p-6 text-white transition-all duration-200"
            >
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="h-5 w-5 text-amber-300" />
                <h4 className="font-bold text-base">Glassmorphism Card</h4>
              </div>
              <p className="text-xs text-white/90 leading-relaxed">
                Notice how the vibrant gradient background smoothly blurs behind this frosted card in real-time.
              </p>
              <div className="mt-4 flex gap-2">
                <span className="rounded-md bg-white/20 px-2.5 py-1 text-[11px] font-semibold backdrop-blur">
                  Interactive Preview
                </span>
              </div>
            </div>
          </div>

          {/* Generated Code Output */}
          <div className="mt-6 rounded-xl bg-slate-950/90 p-4 backdrop-blur border border-white/10">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-slate-400">CSS Styles</span>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1 rounded bg-white/10 px-2.5 py-1 text-xs text-white hover:bg-white/20 transition"
              >
                {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                <span>{copied ? "Copied" : "Copy CSS"}</span>
              </button>
            </div>
            <pre className="text-[11px] font-mono text-emerald-400 overflow-x-auto">
              <code>{cssCode}</code>
            </pre>
          </div>
        </div>
      </div>

      <ToolSEOContent
        toolName="Glassmorphism Generator"
        overview="Generate frosted-glass CSS styling for modern web applications, dashboards, cards, and modal windows with zero guesswork."
        steps={[
          { title: "Adjust Blur and Opacity", desc: "Use the sliders to fine-tune the backdrop blur and background translucency." },
          { title: "Choose Tint", desc: "Select between light frosty glass for dark backgrounds or dark smoky glass for light backgrounds." },
          { title: "Copy CSS", desc: "Click Copy CSS and paste into your stylesheets or Tailwind configuration." },
        ]}
        features={[
          { title: "Cross-Browser Prefixes", desc: "Automatically includes -webkit-backdrop-filter for complete iOS Safari support." },
          { title: "Live Animated Canvas", desc: "Instant visual feedback against dynamic gradient graphics." },
        ]}
      />

      <ToolFAQ items={faqs} toolName="Glassmorphism" />

      <AdSlot type="in-content" slotId="dev-glass-bottom" />
    </div>
  );
}

