"use client";

import { useState, useMemo } from "react";
import ToolHeader from "@/components/common/ToolHeader";
import ToolSEOContent from "@/components/common/ToolSEOContent";
import ToolFAQ, { FAQItem } from "@/components/common/ToolFAQ";
import AdSlot from "@/components/ads/AdSlot";
import { formatBytes } from "@/lib/utils";
import { Copy, Check, Download, FileSliders, Sparkles } from "lucide-react";

const SAMPLE_SVG=`<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
  <!-- Generator: Adobe Illustrator or Figma -->
  <!-- Cleaned by OmniTools -->
  <circle cx="50" cy="50" r="40" stroke="#4f46e5" stroke-width="6" fill="#818cf8" />
  <path d="M35 50 L45 60 L65 40" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
</svg>`;

function optimizeSvg(raw: string): string {
  if (!raw.trim()) return "";
  const cleaned=raw
    .replace(/<!--[\s\S]*?-->/g, "") // remove comments
    .replace(/<\?xml[\s\S]*?\?>/i, "") // remove xml declaration
    .replace(/<!DOCTYPE[\s\S]*?>/i, "") // remove doctype
    .replace(/\s+/g, " ") // collapse whitespaces
    .replace(/> </g, "><") // remove space between tags
    .trim();

  // Previewing arbitrary SVG as HTML is unsafe: SVG supports scripts, event
  // handler attributes, and external resource links. Sanitize only the
  // preview markup while leaving the downloadable text optimized.
  if (typeof DOMParser==="undefined") return cleaned;
  const doc=new DOMParser().parseFromString(cleaned, "image/svg+xml");
  const root=doc.documentElement;
  if (root.nodeName.toLowerCase()!=="svg"||doc.querySelector("parsererror")) return "";

  doc.querySelectorAll("script, foreignObject, iframe, object, embed, audio, video, image, use, link, style").forEach((node) => node.remove());
  doc.querySelectorAll("*").forEach((element) => {
    [...element.attributes].forEach((attribute) => {
      const name=attribute.name.toLowerCase();
      const value=attribute.value.trim().toLowerCase();
      if (name.startsWith("on")||name==="href"||name==="xlink:href"||(name==="style"&&value.includes("url("))) {
        element.removeAttribute(attribute.name);
      }
    });
  });
  return new XMLSerializer().serializeToString(root);
}

export default function SvgOptimizerPage() {
  const [svgInput, setSvgInput]=useState(SAMPLE_SVG);
  const [copied, setCopied]=useState(false);

  const optimizedSvg=useMemo(() => optimizeSvg(svgInput), [svgInput]);

  const originalSize=new Blob([svgInput]).size;
  const optimizedSize=new Blob([optimizedSvg]).size;
  const savedPercent=
    originalSize>0? Math.max(0, Math.round(((originalSize-optimizedSize)/originalSize)*100)):0;

  const handleCopy=() => {
    navigator.clipboard.writeText(optimizedSvg).then(
      () => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      },
      () => setCopied(false)
    );
  };

  const handleDownload=() => {
    const blob=new Blob([optimizedSvg], { type: "image/svg+xml" });
    const url=URL.createObjectURL(blob);
    const a=document.createElement("a");
    a.href=url;
    a.download="optimized.svg";
    a.click();
    URL.revokeObjectURL(url);
  };

  const faqs: FAQItem[]=[
    {
      question: "Why should I optimize SVG files?",
      answer:
        "Design tools like Illustrator and Figma insert excessive editor metadata, hidden layers, and comments into SVGs. Stripping these unnecessary bytes reduces file payload by up to 50% without altering visual rendering.",
    },
    {
      question: "Is this safe for React and Next.js icons?",
      answer:
        "Yes, our cleaner outputs clean, valid standard XML tags ready to paste into JSX or SVGR icon libraries.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <ToolHeader
        title="SVG Optimizer & Cleaner"
        description="Strip unnecessary metadata, editor comments, and bloated whitespace from SVG vector assets in real-time."
        category="files"
      />

      <AdSlot type="leaderboard" slotId="files-svg-top" />

      <div className="my-8 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-xs">
            <span className="font-semibold text-slate-600">Original: {formatBytes(originalSize)}</span>
            <span className="text-slate-300">•</span>
            <span className="font-bold text-emerald-600">
              Optimized: {formatBytes(optimizedSize)} ({savedPercent}% smaller)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              {copied? <Check className="h-3.5 w-3.5 text-emerald-500" />:<Copy className="h-3.5 w-3.5" />}
              <span>{copied? "Copied SVG":"Copy Code"}</span>
            </button>
            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1 text-xs font-semibold text-white hover:bg-indigo-700 shadow-sm"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download SVG</span>
            </button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Input & Output */}
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Paste Raw SVG
            </label>
            <textarea
              rows={12}
              value={svgInput}
              onChange={(e) => setSvgInput(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 p-3 font-mono text-xs text-slate-900 outline-none focus:border-indigo-500"
            />
          </div>

          {/* Live Render Preview */}
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Render Preview
            </label>
            <div className="flex h-[240px] items-center justify-center rounded-2xl border border-slate-200 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)](#262626_1px,transparent_1px)] [background-size:16px_16px] p-6">
              <div
                dangerouslySetInnerHTML={{ __html: optimizedSvg }}
                className="max-h-full max-w-full flex items-center justify-center"
              />
            </div>
          </div>
        </div>
      </div>

      <ToolSEOContent
        toolName="SVG Optimizer"
        overview="SVGs exported directly from Figma, Sketch, or Adobe Illustrator often contain unnecessary doctype strings, editor tags, XML namespaces, and comments. This tool minifies the code for crisp, fast-loading web rendering."
        steps={[
          { title: "Paste SVG Code", desc: "Copy the code from your design software or text editor and paste it into the left box." },
          { title: "Review Live Preview", desc: "Ensure your graphic renders identically without distortion." },
          { title: "Copy or Download", desc: "Grab the clean, compressed SVG markup with one click." },
        ]}
        features={[
          { title: "Comment & Doctype Removal", desc: "Strips redundant editor headers that slow down DOM parsing." },
          { title: "Live Canvas Rendering", desc: "Instant visual verification against checkered transparency." },
        ]}
      />

      <ToolFAQ items={faqs} toolName="SVG Optimizer" />

      <AdSlot type="in-content" slotId="files-svg-bottom" />
    </div>
  );
}
