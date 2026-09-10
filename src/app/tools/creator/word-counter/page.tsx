"use client";

import { useState, useMemo } from "react";
import ToolHeader from "@/components/common/ToolHeader";
import ToolSEOContent from "@/components/common/ToolSEOContent";
import ToolFAQ, { FAQItem } from "@/components/common/ToolFAQ";
import AdSlot from "@/components/ads/AdSlot";
import { AlignLeft, Clock, Mic, FileText, Trash2, Copy, Check } from "lucide-react";

export default function WordCounterPage() {
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);

  const stats = useMemo(() => {
    const trimmed = text.trim();
    if (!trimmed) {
      return {
        words: 0,
        characters: 0,
        charactersNoSpaces: 0,
        sentences: 0,
        paragraphs: 0,
        readingTimeMinutes: 0,
        speakingTimeMinutes: 0,
        topKeywords: [],
      };
    }

    const wordsArray = trimmed.split(/\s+/).filter(Boolean);
    const words = wordsArray.length;
    const characters = text.length;
    const charactersNoSpaces = text.replace(/\s/g, "").length;
    const sentences = (trimmed.match(/[.!?]+(?:\s|$)/g) || []).length || (words > 0 ? 1 : 0);
    const paragraphs = trimmed.split(/\n+/).filter((p) => p.trim().length > 0).length;

    // Reading speed: ~200-250 wpm, Speaking: ~130 wpm
    const readingTimeMinutes = Math.max(0.1, Number((words / 225).toFixed(1)));
    const speakingTimeMinutes = Math.max(0.1, Number((words / 130).toFixed(1)));

    // Keyword density
    const frequency: Record<string, number> = {};
    const stopWords = new Set(["the", "and", "a", "an", "in", "on", "of", "to", "is", "it", "that", "this", "for", "with", "as"]);
    wordsArray.forEach((w) => {
      const clean = w.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (clean.length > 2 && !stopWords.has(clean)) {
        frequency[clean] = (frequency[clean] || 0) + 1;
      }
    });

    const topKeywords = Object.entries(frequency)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    return {
      words,
      characters,
      charactersNoSpaces,
      sentences,
      paragraphs,
      readingTimeMinutes,
      speakingTimeMinutes,
      topKeywords,
    };
  }, [text]);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const faqs: FAQItem[] = [
    {
      question: "How is estimated reading time calculated?",
      answer:
        "The standard benchmark for adult silent reading speed is approximately 200 to 250 words per minute (WPM). Speaking speed for presentations, videos, and podcasts averages 130 to 150 WPM.",
    },
    {
      question: "What is the recommended character count for social media posts?",
      answer:
        "Twitter/X standard limit is 280 characters. LinkedIn posts perform best between 1,000 and 1,500 characters. Meta/Instagram captions are capped at 2,200 characters.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <ToolHeader
        title="Word, Character & Reading Time Counter"
        description="Real-time text analysis with word counts, character frequencies, speaking durations, and keyword densities for writers and creators."
        category="creator"
      />

      <AdSlot type="leaderboard" slotId="creator-word-top" />

      {/* Main Stats Counters */}
      <div className="my-8 grid gap-4 grid-cols-2 sm:grid-cols-4">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm">
          <span className="text-[11px] font-semibold uppercase text-slate-500">Words</span>
          <div className="mt-1 text-3xl font-extrabold text-indigo-600">
            {stats.words}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm">
          <span className="text-[11px] font-semibold uppercase text-slate-500">Characters</span>
          <div className="mt-1 text-3xl font-extrabold text-slate-900">
            {stats.characters}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm">
          <span className="text-[11px] font-semibold uppercase text-slate-500">Reading Time</span>
          <div className="mt-1 text-2xl font-bold text-emerald-600 flex items-center gap-1">
            <Clock className="w-5 h-5" />
            <span>{stats.readingTimeMinutes} min</span>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm">
          <span className="text-[11px] font-semibold uppercase text-slate-500">Speaking Time</span>
          <div className="mt-1 text-2xl font-bold text-amber-600 flex items-center gap-1">
            <Mic className="w-5 h-5" />
            <span>{stats.speakingTimeMinutes} min</span>
          </div>
        </div>
      </div>

      {/* Editor Box */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-slate-700">
            Editor
          </span>
          <div className="flex gap-2">
            <button
              onClick={handleCopy}
              disabled={!text}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-30"
            >
              {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
            <button
              onClick={() => setText("")}
              disabled={!text}
              className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-medium text-rose-700 hover:bg-rose-100 disabled:opacity-30"
            >
              <Trash2 className="h-3 w-3" />
              <span>Clear</span>
            </button>
          </div>
        </div>

        <textarea
          rows={10}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Start typing or paste your essay, script, article, or social media caption here..."
          className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 p-4 text-sm text-slate-900 outline-none focus:border-indigo-500 leading-relaxed"
        />

        {/* Detailed Breakdown */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
          <div className="flex gap-4">
            <span>Sentences: <strong>{stats.sentences}</strong></span>
            <span>Paragraphs: <strong>{stats.paragraphs}</strong></span>
            <span>No Spaces: <strong>{stats.charactersNoSpaces}</strong></span>
          </div>

          {stats.topKeywords.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-700">Top Words:</span>
              {stats.topKeywords.map(([kw, count]) => (
                <span
                  key={kw}
                  className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-700"
                >
                  {kw} ({count})
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <ToolSEOContent
        toolName="Word & Character Counter"
        overview="Keep your writing within strict character constraints for YouTube titles, Amazon Kindle books, Twitter threads, essays, and college applications with live statistical feedback."
        steps={[
          { title: "Type or Paste Text", desc: "Paste your content directly into the writing workspace." },
          { title: "Review Real-Time Metrics", desc: "Instantly track word count, reading pace, and sentence totals." },
          { title: "Optimize Keyword Density", desc: "Check repeated word frequencies to avoid over-optimizing or keyword stuffing." },
        ]}
        features={[
          { title: "Speaking vs. Reading Estimator", desc: "Perfect for YouTubers, podcasters, and keynote speakers planning speech timing." },
          { title: "Instant Local Execution", desc: "Zero cloud syncing — write securely without anyone reading your drafts." },
        ]}
      />

      <ToolFAQ items={faqs} toolName="Word Counter" />

      <AdSlot type="in-content" slotId="creator-word-bottom" />
    </div>
  );
}

