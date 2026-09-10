"use client";

import { useState, useRef } from "react";
import ToolHeader from "@/components/common/ToolHeader";
import ToolSEOContent from "@/components/common/ToolSEOContent";
import ToolFAQ, { FAQItem } from "@/components/common/ToolFAQ";
import AdSlot from "@/components/ads/AdSlot";
import { formatBytes } from "@/lib/utils";
import { PDFDocument } from "pdf-lib";
import { UploadCloud, FileText, ArrowUp, ArrowDown, Trash2, Download, ShieldCheck, Loader2 } from "lucide-react";

interface UploadedPdf {
  id: string;
  file: File;
  name: string;
  size: number;
}

export default function PdfMergerPage() {
  const [pdfFiles, setPdfFiles] = useState<UploadedPdf[]>([]);
  const [merging, setMerging] = useState(false);
  const [mergedUrl, setMergedUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFilesAdded = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files).map((file) => ({
        id: Math.random().toString(36).substring(7),
        file,
        name: file.name,
        size: file.size,
      }));
      setPdfFiles((prev) => [...prev, ...newFiles]);
      setMergedUrl(null);
    }
  };

  const moveUp = (index: number) => {
    if (index === 0) return;
    setPdfFiles((prev) => {
      const copy = [...prev];
      const temp = copy[index - 1];
      copy[index - 1] = copy[index];
      copy[index] = temp;
      return copy;
    });
    setMergedUrl(null);
  };

  const moveDown = (index: number) => {
    if (index === pdfFiles.length - 1) return;
    setPdfFiles((prev) => {
      const copy = [...prev];
      const temp = copy[index + 1];
      copy[index + 1] = copy[index];
      copy[index] = temp;
      return copy;
    });
    setMergedUrl(null);
  };

  const removeFile = (id: string) => {
    setPdfFiles((prev) => prev.filter((f) => f.id !== id));
    setMergedUrl(null);
  };

  const handleMerge = async () => {
    if (pdfFiles.length < 2) return;
    setMerging(true);

    try {
      const mergedPdf = await PDFDocument.create();

      for (const item of pdfFiles) {
        const arrayBuffer = await item.file.arrayBuffer();
        const pdf = await PDFDocument.load(arrayBuffer);
        const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
        copiedPages.forEach((page) => mergedPdf.addPage(page));
      }

      const mergedPdfBytes = await mergedPdf.save();
      const blob = new Blob([mergedPdfBytes as Uint8Array<ArrayBuffer>], { type: "application/pdf" });
      setMergedUrl(URL.createObjectURL(blob));
    } catch (err) {
      console.error("PDF Merge Error:", err);
      alert("Error merging PDFs. Please check if any PDF is password-protected or corrupted.");
    } finally {
      setMerging(false);
    }
  };

  const faqs: FAQItem[] = [
    {
      question: "Is it safe to merge sensitive legal or financial PDF files?",
      answer:
        "Yes, 100%. Traditional online PDF tools upload your sensitive contracts and tax documents to remote servers. OmniTools processes PDF files entirely client-side using WebAssembly and JavaScript. Nothing is sent over the internet.",
    },
    {
      question: "Can I rearrange the order of pages/files before merging?",
      answer:
        "Yes, simply click the Up and Down arrow buttons next to any PDF in the list to customize the exact page sequence.",
    },
    {
      question: "Is there any file size limit?",
      answer:
        "Because merging happens in your computer's RAM, there are no artificial file size limits or paywalls.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <ToolHeader
        title="Client-Side PDF Merger"
        description="Combine multiple PDF documents into a single file directly inside your browser. 100% private with zero cloud uploads."
        category="files"
        badge="100% Offline & Private"
      />

      <AdSlot type="leaderboard" slotId="files-pdf-top" />

      <div className="my-8 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm">
        {/* Upload Zone */}
        <div
          onClick={() => fileInputRef.current?.click()}
          className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 py-12 text-center cursor-pointer hover:border-indigo-500 hover:bg-slate-50/50 transition"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf"
            multiple
            onChange={handleFilesAdded}
            className="hidden"
          />
          <div className="rounded-full bg-indigo-50 p-3.5 text-indigo-600 mb-3">
            <UploadCloud className="h-7 w-7" />
          </div>
          <h3 className="text-sm font-bold text-slate-900">
            Select Multiple PDF Documents
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Files remain strictly on your local computer.
          </p>
        </div>

        {/* Selected Files List */}
        {pdfFiles.length > 0 && (
          <div className="mt-6 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Files to Combine ({pdfFiles.length})
            </h4>

            <div className="space-y-2">
              {pdfFiles.map((item, index) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-200 text-xs font-bold text-slate-700">
                      {index + 1}
                    </span>
                    <FileText className="h-5 w-5 text-indigo-500" />
                    <div>
                      <p className="text-xs font-semibold text-slate-900 line-clamp-1">
                        {item.name}
                      </p>
                      <span className="text-[11px] text-slate-400">{formatBytes(item.size)}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => moveUp(index)}
                      disabled={index === 0}
                      aria-label="Move file up in merge order"
                      className="p-1 rounded hover:bg-slate-200 disabled:opacity-30"
                    >
                      <ArrowUp className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => moveDown(index)}
                      disabled={index === pdfFiles.length - 1}
                      aria-label="Move file down in merge order"
                      className="p-1 rounded hover:bg-slate-200 disabled:opacity-30"
                    >
                      <ArrowDown className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => removeFile(item.id)}
                      aria-label="Remove file from merge list"
                      className="p-1 rounded text-rose-500 hover:bg-rose-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Merge Action */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
              <span className="text-xs text-slate-500">
                Total files: <strong>{pdfFiles.length}</strong>
              </span>

              {mergedUrl ? (
                <a
                  href={mergedUrl}
                  download="merged-documents.pdf"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow hover:bg-emerald-700 transition"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Combined PDF</span>
                </a>
              ) : (
                <button
                  onClick={handleMerge}
                  disabled={pdfFiles.length < 2 || merging}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow hover:bg-indigo-700 disabled:opacity-50 transition"
                >
                  {merging ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Merging Locally...</span>
                    </>
                  ) : (
                    <span>Merge {pdfFiles.length} PDFs Now</span>
                  )}
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      <ToolSEOContent
        toolName="Client-Side PDF Merger"
        overview="Combining confidential PDF documents like employment contracts, bank statements, or tax filings on standard web converters risks data leaks. This tool uses pdf-lib to compile and reorder pages locally inside your browser sandbox."
        steps={[
          { title: "Select PDF Documents", desc: "Select two or more PDF files from your computer or phone." },
          { title: "Reorder Sequence", desc: "Use the Up and Down arrow buttons to ensure documents are arranged in your preferred order." },
          { title: "Merge & Save", desc: "Click Merge to compile your single combined PDF and download it instantly." },
        ]}
        features={[
          { title: "Zero Upload Policy", desc: "Your files never leave your computer or touch our servers." },
          { title: "Unlimited Usage", desc: "No page caps, daily limits, or subscription fees." },
        ]}
      />

      <ToolFAQ items={faqs} toolName="PDF Merging" />

      <AdSlot type="in-content" slotId="files-pdf-bottom" />
    </div>
  );
}

