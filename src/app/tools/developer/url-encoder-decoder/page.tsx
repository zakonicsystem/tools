"use client";

import { useState } from "react";
import ToolHeader from "@/components/common/ToolHeader";
import ToolSEOContent from "@/components/common/ToolSEOContent";
import ToolFAQ, { FAQItem } from "@/components/common/ToolFAQ";
import AdSlot from "@/components/ads/AdSlot";
import { Link as LinkIcon, Copy, Check, ArrowRightLeft } from "lucide-react";

export default function UrlEncoderDecoderPage() {
  const [input, setInput] = useState("https://example.com/search?query=hello world & category=web tools!");
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [copied, setCopied] = useState(false);

  const output = (() => {
    try {
      if (mode === "encode") {
        return encodeURIComponent(input);
      } else {
        return decodeURIComponent(input);
      }
    } catch {
      return "(Error: Malformed URI sequence)";
    }
  })();

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSwap = () => {
    setInput(output);
    setMode(mode === "encode" ? "decode" : "encode");
  };

  const faqs: FAQItem[] = [
    {
      question: "Why do URLs need to be encoded?",
      answer:
        "URLs can only contain standard ASCII characters. Special characters like spaces, ampersands (&), and slashes (/) have syntactic meaning in HTTP requests and must be percent-encoded (e.g., spaces become %20) to prevent broken links or security exploits.",
    },
    {
      question: "What is the difference between encodeURI and encodeURIComponent?",
      answer:
        "`encodeURI` is intended for complete URLs and does not encode characters like `://` or `?`. `encodeURIComponent` encodes all special characters, making query parameter values safe to transmit.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <ToolHeader
        title="URL Encoder & Decoder"
        description="Safely percent-encode and decode URL query parameters, special characters, and web links."
        category="developer"
      />

      <AdSlot type="leaderboard" slotId="dev-url-top" />

      <div className="my-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        {/* Toggle Mode */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
          <div className="flex gap-2">
            <button
              onClick={() => setMode("encode")}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                mode === "encode"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "bg-slate-50 text-slate-600 hover:bg-slate-100"
              }`}
            >
              Encode URL
            </button>
            <button
              onClick={() => setMode("decode")}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                mode === "decode"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "bg-slate-50 text-slate-600 hover:bg-slate-100"
              }`}
            >
              Decode URL
            </button>
          </div>

          <button
            onClick={handleSwap}
            className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition"
          >
            <ArrowRightLeft className="h-3.5 w-3.5" />
            <span>Swap Input/Output</span>
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Input */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {mode === "encode" ? "Raw String to Encode" : "Encoded URL to Decode"}
            </label>
            <textarea
              rows={8}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 font-mono text-xs text-slate-900 outline-none focus:border-indigo-600 focus:bg-white"
            />
          </div>

          {/* Output */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-slate-700">Result</label>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1 text-xs font-bold text-indigo-600 hover:underline"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <textarea
              readOnly
              rows={8}
              value={output}
              className="w-full rounded-2xl border border-slate-200 bg-slate-100/60 p-3 font-mono text-xs text-indigo-950 outline-none select-all"
            />
          </div>
        </div>
      </div>

      <ToolSEOContent
        toolName="URL Encoder & Decoder"
        overview="When building web apps or passing data in HTTP query parameters, special characters like spaces (%20) and ampersands (%26) can corrupt URLs. This utility provides standard RFC 3986 percent-encoding."
        steps={[
          { title: "Select Mode", desc: "Choose Encode or Decode based on your input format." },
          { title: "Paste URL or String", desc: "Type or paste your link into the editor." },
          { title: "Copy Result", desc: "Copy the sanitized, web-safe string with one click." },
        ]}
        features={[
          { title: "RFC 3986 Standard", desc: "Complies with official uniform resource identifier percent-encoding standards." },
          { title: "Bidirectional Swap", desc: "Easily flip input and output with the Swap button." },
        ]}
      />

      <ToolFAQ items={faqs} toolName="URL Encoding" />

      <AdSlot type="in-content" slotId="dev-url-bottom" />
    </div>
  );
}

