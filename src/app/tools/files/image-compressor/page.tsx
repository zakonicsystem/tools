"use client";

import { useState, useRef } from "react";
import ToolHeader from "@/components/common/ToolHeader";
import ToolSEOContent from "@/components/common/ToolSEOContent";
import ToolFAQ, { FAQItem } from "@/components/common/ToolFAQ";
import AdSlot from "@/components/ads/AdSlot";
import { formatBytes } from "@/lib/utils";
import { UploadCloud, Download, Image as ImageIcon, Sparkles, CheckCircle2 } from "lucide-react";

export default function ImageCompressorPage() {
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [compressedUrl, setCompressedUrl] = useState<string | null>(null);
  const [compressedSize, setCompressedSize] = useState<number | null>(null);
  const [quality, setQuality] = useState<number>(75);
  const [outputFormat, setOutputFormat] = useState<"image/jpeg" | "image/webp" | "image/png">("image/webp");
  const [processing, setProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processImage(file, quality, outputFormat);
    }
  };

  const processImage = (
    file: File,
    qualityPercent: number,
    format: "image/jpeg" | "image/webp" | "image/png"
  ) => {
    setOriginalFile(file);
    setOriginalUrl(URL.createObjectURL(file));
    setProcessing(true);

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(img, 0, 0);
          canvas.toBlob(
            (blob) => {
              if (blob) {
                setCompressedSize(blob.size);
                setCompressedUrl(URL.createObjectURL(blob));
              }
              setProcessing(false);
            },
            format,
            qualityPercent / 100
          );
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleQualityChange = (newQuality: number) => {
    setQuality(newQuality);
    if (originalFile) {
      processImage(originalFile, newQuality, outputFormat);
    }
  };

  const handleFormatChange = (newFormat: "image/jpeg" | "image/webp" | "image/png") => {
    setOutputFormat(newFormat);
    if (originalFile) {
      processImage(originalFile, quality, newFormat);
    }
  };

  const savingsPercent =
    originalFile && compressedSize
      ? Math.max(0, Math.round(((originalFile.size - compressedSize) / originalFile.size) * 100))
      : 0;

  const faqs: FAQItem[] = [
    {
      question: "Are my photos uploaded to your server?",
      answer:
        "No, never. OmniTools compresses and optimizes images 100% locally inside your browser using the HTML5 Canvas API and WebAssembly. Your photos never leave your device.",
    },
    {
      question: "Why convert images to WebP?",
      answer:
        "WebP images are typically 25% to 35% smaller than comparable JPEGs and PNGs while preserving visual clarity, significantly improving website Google PageSpeed and SEO rankings.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <ToolHeader
        title="In-Browser Image Compressor & WebP Converter"
        description="Compress, resize, and convert JPEG, PNG, and WebP images client-side without uploading your files to any third-party server."
        category="files"
        badge="100% In-Browser & Private"
      />

      <AdSlot type="leaderboard" slotId="files-img-top" />

      <div className="my-8 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm">
        {/* Drag & Drop Upload */}
        {!originalFile ? (
          <div
            onClick={() => fileInputRef.current?.click()}
            className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 py-16 text-center cursor-pointer hover:border-indigo-500 hover:bg-slate-50/50 transition"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png, image/jpeg, image/webp"
              onChange={handleFileChange}
              className="hidden"
            />
            <div className="rounded-full bg-indigo-50 p-4 text-indigo-600 mb-4">
              <UploadCloud className="h-8 w-8" />
            </div>
            <h3 className="text-base font-bold text-slate-900">
              Choose an Image or Drag & Drop Here
            </h3>
            <p className="mt-1 text-xs text-slate-500 max-w-sm">
              Supports PNG, JPG, and WebP. 100% private in-browser compression.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Settings & Sliders */}
            <div className="grid gap-6 sm:grid-cols-2 rounded-2xl border border-slate-200 bg-slate-50/50 p-4">
              <div>
                <label className="mb-1 flex justify-between text-xs font-semibold text-slate-700">
                  <span>Compression Quality</span>
                  <span className="text-indigo-600 font-bold">{quality}%</span>
                </label>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={quality}
                  onChange={(e) => handleQualityChange(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Output Format
                </label>
                <div className="flex gap-2">
                  {(["image/webp", "image/jpeg", "image/png"] as const).map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => handleFormatChange(fmt)}
                      className={`flex-1 rounded-xl py-1.5 text-xs font-medium uppercase transition ${
                        outputFormat === fmt
                          ? "bg-indigo-600 text-white"
                          : "border border-slate-200 bg-white text-slate-700"
                      }`}
                    >
                      {fmt.replace("image/", "")}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Comparison Cards */}
            <div className="grid gap-6 sm:grid-cols-2">
              {/* Original */}
              <div className="rounded-2xl border border-slate-200 p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-700">Original File</span>
                  <span className="text-xs text-slate-500">{formatBytes(originalFile.size)}</span>
                </div>
                {originalUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={originalUrl}
                    alt="Original Preview"
                    className="h-48 w-full object-contain rounded-xl bg-slate-100"
                  />
                )}
              </div>

              {/* Compressed */}
              <div className="rounded-2xl border border-emerald-300 bg-emerald-50/20 p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-emerald-700">
                    Compressed ({savingsPercent}% Smaller)
                  </span>
                  <span className="text-xs font-bold text-emerald-600">
                    {compressedSize ? formatBytes(compressedSize) : "Processing..."}
                  </span>
                </div>
                {compressedUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={compressedUrl}
                    alt="Compressed Preview"
                    className="h-48 w-full object-contain rounded-xl bg-slate-100"
                  />
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <button
                onClick={() => {
                  setOriginalFile(null);
                  setOriginalUrl(null);
                  setCompressedUrl(null);
                }}
                className="text-xs text-slate-500 hover:underline"
              >
                Upload different image
              </button>

              {compressedUrl && (
                <a
                  href={compressedUrl}
                  download={`compressed-${originalFile.name.replace(/\.[^/.]+$/, "")}.${outputFormat.replace("image/", "")}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow hover:bg-emerald-700 active:scale-95 transition"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Optimized Image ({formatBytes(compressedSize || 0)})</span>
                </a>
              )}
            </div>
          </div>
        )}
      </div>

      <ToolSEOContent
        toolName="In-Browser Image Compressor"
        overview="Uncompressed images represent the #1 reason for slow website load times and high bandwidth costs. This tool reduces image byte size by up to 80% without perceptible loss of sharpness, directly inside your browser."
        steps={[
          { title: "Select Image", desc: "Drag and drop any JPG, PNG, or WebP photo into the compression dropzone." },
          { title: "Adjust Quality Slider", desc: "Fine-tune the compression quality percentage to strike your ideal balance." },
          { title: "Download Instantly", desc: "Save the optimized photo immediately with zero server wait times." },
        ]}
        features={[
          { title: "Zero Server Uploads", desc: "Your sensitive personal photos never touch external cloud servers." },
          { title: "Next-Gen WebP Conversion", desc: "Convert bulky PNGs and JPEGs into compact, modern WebP formats." },
        ]}
      />

      <ToolFAQ items={faqs} toolName="Image Compression" />

      <AdSlot type="in-content" slotId="files-img-bottom" />
    </div>
  );
}

