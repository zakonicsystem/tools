"use client";

import { useState } from "react";
import ToolHeader from "@/components/common/ToolHeader";
import ToolSEOContent from "@/components/common/ToolSEOContent";
import ToolFAQ, { FAQItem } from "@/components/common/ToolFAQ";
import AdSlot from "@/components/ads/AdSlot";
import { Type, Copy, Check, Sparkles } from "lucide-react";

export default function CaseConverterPage() {
  const [text, setText] = useState("the quick BROWN fox jumps over the lazy dog");
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toSentenceCase = () => {
    setText((prev) =>
      prev
        .toLowerCase()
        .replace(/(^\s*\w|[.!?]\s*\w)/g, (c) => c.toUpperCase())
    );
  };

  const toTitleCase = () => {
    setText((prev) =>
      prev
        .toLowerCase()
        .split(" ")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ")
    );
  };

  const toCamelCase = () => {
    setText((prev) =>
      prev
        .replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) =>
          index === 0 ? word.toLowerCase() : word.toUpperCase()
        )
        .replace(/\s+/g, "")
    );
  };

  const toSnakeCase = () => {
    setText((prev) =>
      prev
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, "")
        .replace(/[\s-]+/g, "_")
    );
  };

  const toKebabCase = () => {
    setText((prev) =>
      prev
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, "")
        .replace(/[\s_]+/g, "-")
    );
  };

  const toPascalCase = () => {
    setText((prev) =>
      prev
        .replace(/(?:^\w|[A-Z]|\b\w)/g, (word) => word.toUpperCase())
        .replace(/\s+/g, "")
    );
  };

  const removeExtraSpaces = () => {
    setText((prev) => prev.replace(/\s+/g, " ").trim());
  };

  const faqs: FAQItem[] = [
    {
      question: "What is kebab-case used for?",
      answer:
        "kebab-case (hyphen-separated words) is the industry standard for SEO-friendly URL slugs, CSS class names, and web addresses because search engines treat hyphens as natural word dividers.",
    },
    {
      question: "What is the difference between camelCase and PascalCase?",
      answer:
        "camelCase starts with a lowercase letter (e.g. `myVariable`), commonly used for JavaScript variables and methods. PascalCase capitalizes every word including the first (e.g. `UserProfile`), commonly used for React components and classes.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <ToolHeader
        title="Text Case Converter & Slug Cleaner"
        description="Quickly convert strings between UPPERCASE, lowercase, Title Case, camelCase, snake_case, and SEO kebab-case slugs."
        category="creator"
      />

      <AdSlot type="leaderboard" slotId="creator-case-top" />

      <div className="my-8 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm">
        <div className="mb-3 flex items-center justify-between">
          <label className="text-xs font-semibold text-slate-700">
            Input Text
          </label>
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1 text-xs font-semibold text-white hover:bg-indigo-700 shadow-sm"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? "Copied!" : "Copy Result"}</span>
          </button>
        </div>

        <textarea
          rows={6}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 p-4 text-xs font-mono text-slate-900 outline-none focus:border-indigo-500"
        />

        {/* Action buttons */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            onClick={() => setText(text.toUpperCase())}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            UPPERCASE
          </button>
          <button
            onClick={() => setText(text.toLowerCase())}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            lowercase
          </button>
          <button
            onClick={toTitleCase}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            Title Case
          </button>
          <button
            onClick={toSentenceCase}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            Sentence case
          </button>
          <button
            onClick={toCamelCase}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            camelCase
          </button>
          <button
            onClick={toPascalCase}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            PascalCase
          </button>
          <button
            onClick={toSnakeCase}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            snake_case
          </button>
          <button
            onClick={toKebabCase}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            kebab-case (URL Slug)
          </button>
          <button
            onClick={removeExtraSpaces}
            className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
          >
            Clean Extra Spaces
          </button>
        </div>
      </div>

      <ToolSEOContent
        toolName="Case Converter"
        overview="Format headings, fix accidental caps lock sentences, and convert naming styles for database schemas and code variables instantly."
        steps={[
          { title: "Input Text", desc: "Paste or type your text directly into the box." },
          { title: "Select Case Transformation", desc: "Click any format button to convert the entire text in a split second." },
          { title: "Copy Result", desc: "Click Copy Result to save the converted string to your clipboard." },
        ]}
        features={[
          { title: "Developer Friendly", desc: "Supports camelCase, snake_case, and PascalCase for programmer workflows." },
          { title: "URL Slug Cleaner", desc: "Instantly turns article headlines into clean, web-safe kebab-case slugs." },
        ]}
      />

      <ToolFAQ items={faqs} toolName="Case Converter" />

      <AdSlot type="in-content" slotId="creator-case-bottom" />
    </div>
  );
}

