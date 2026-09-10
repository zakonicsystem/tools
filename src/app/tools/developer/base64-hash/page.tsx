"use client";

import { useState, useEffect } from "react";
import ToolHeader from "@/components/common/ToolHeader";
import ToolSEOContent from "@/components/common/ToolSEOContent";
import ToolFAQ, { FAQItem } from "@/components/common/ToolFAQ";
import AdSlot from "@/components/ads/AdSlot";
import { Check, Copy, Binary, Hash } from "lucide-react";

async function computeHash(algo: string, text: string): Promise<string> {
  if (!text || typeof window === "undefined" || !window.crypto || !window.crypto.subtle) {
    return "";
  }
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  const hashBuffer = await window.crypto.subtle.digest(algo, data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

export default function Base64HashPage() {
  const [inputText, setInputText] = useState("Hello, OmniTools World!");
  const [base64Encoded, setBase64Encoded] = useState("");
  const [base64Decoded, setBase64Decoded] = useState("");
  const [sha256Hash, setSha256Hash] = useState("");
  const [sha512Hash, setSha512Hash] = useState("");
  const [sha1Hash, setSha1Hash] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    try {
      setBase64Encoded(btoa(unescape(encodeURIComponent(inputText))));
    } catch {
      setBase64Encoded("Encoding Error");
    }

    try {
      setBase64Decoded(decodeURIComponent(escape(atob(inputText))));
    } catch {
      setBase64Decoded("(Not valid Base64 string)");
    }

    computeHash("SHA-256", inputText).then(setSha256Hash);
    computeHash("SHA-512", inputText).then(setSha512Hash);
    computeHash("SHA-1", inputText).then(setSha1Hash);
  }, [inputText]);

  const handleCopy = (val: string, key: string) => {
    navigator.clipboard.writeText(val);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const faqs: FAQItem[] = [
    {
      question: "What is the difference between Base64 and Hashing?",
      answer:
        "Base64 is a reversible encoding scheme designed to safely transmit binary data across text systems. Hashing (like SHA-256) is a one-way mathematical function that produces a unique, irreversible digital fingerprint.",
    },
    {
      question: "Is SHA-256 secure?",
      answer:
        "Yes, SHA-256 is an NSA-designed cryptographic hash function widely used in SSL/TLS certificates, digital signatures, and Bitcoin blockchain consensus with zero known collision vulnerabilities.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <ToolHeader
        title="Base64 Encoder/Decoder & Hash Generator"
        description="Encode or decode Base64 strings and generate SHA-256, SHA-512, and SHA-1 cryptographic hashes client-side."
        category="developer"
      />

      <AdSlot type="leaderboard" slotId="dev-base64-top" />

      <div className="my-8 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm">
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Input String
          </label>
          <textarea
            rows={3}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-3 font-mono text-xs text-slate-900 outline-none focus:border-indigo-500"
          />
        </div>

        {/* Results grid */}
        <div className="mt-6 space-y-4">
          {/* Base64 Encoded */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold text-slate-800">Base64 Encoded</span>
              <button
                onClick={() => handleCopy(base64Encoded, "b64enc")}
                className="flex items-center gap-1 text-xs text-indigo-600 hover:underline"
              >
                {copiedKey === "b64enc" ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                <span>{copiedKey === "b64enc" ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <p className="font-mono text-xs text-slate-600 break-all">{base64Encoded}</p>
          </div>

          {/* SHA-256 */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold text-slate-800">SHA-256 Hash</span>
              <button
                onClick={() => handleCopy(sha256Hash, "sha256")}
                className="flex items-center gap-1 text-xs text-indigo-600 hover:underline"
              >
                {copiedKey === "sha256" ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                <span>{copiedKey === "sha256" ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <p className="font-mono text-xs text-emerald-600 break-all">{sha256Hash}</p>
          </div>

          {/* SHA-512 */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold text-slate-800">SHA-512 Hash</span>
              <button
                onClick={() => handleCopy(sha512Hash, "sha512")}
                className="flex items-center gap-1 text-xs text-indigo-600 hover:underline"
              >
                {copiedKey === "sha512" ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                <span>{copiedKey === "sha512" ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <p className="font-mono text-xs text-violet-600 break-all">{sha512Hash}</p>
          </div>
        </div>
      </div>

      <ToolSEOContent
        toolName="Base64 & Hash Generator"
        overview="Generate standard cryptographic checksums and base64 string representations using the browser's hardware-accelerated Web Crypto API."
        steps={[
          { title: "Type or Paste Text", desc: "Enter your raw string, password, or base64 token into the input area." },
          { title: "Review Computed Output", desc: "Instant calculation of SHA-256, SHA-512, and Base64." },
          { title: "Copy with One Click", desc: "Click the copy button beside any format to paste directly into your project." },
        ]}
        features={[
          { title: "Hardware-Accelerated Web Crypto", desc: "Uses native Web Crypto SubtleCrypto for millisecond execution." },
          { title: "Full Privacy", desc: "Your strings and passwords never traverse the internet." },
        ]}
      />

      <ToolFAQ items={faqs} toolName="Base64 and Hashes" />

      <AdSlot type="in-content" slotId="dev-base64-bottom" />
    </div>
  );
}

