"use client";

import { useState, useMemo } from "react";
import ToolHeader from "@/components/common/ToolHeader";
import ToolSEOContent from "@/components/common/ToolSEOContent";
import ToolFAQ, { FAQItem } from "@/components/common/ToolFAQ";
import AdSlot from "@/components/ads/AdSlot";
import { SearchCode, Check, Copy, Sparkles, BookOpen } from "lucide-react";

const SAMPLE_TEXT = `Contact us at support@omnitools.com or sales@enterprise.co.uk!
Our telephone is +1 (555) 234-5678 and office IP is 192.168.1.105.
Order #84920 was placed on 2026-05-18 by user_id: 9942.`;

const COMMON_PATTERNS = [
  { name: "Email Address", pattern: "[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}", flags: "g" },
  { name: "IPv4 Address", pattern: "\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b", flags: "g" },
  { name: "Date (YYYY-MM-DD)", pattern: "\\b\\d{4}-\\d{2}-\\d{2}\\b", flags: "g" },
  { name: "Phone Number", pattern: "\\+?\\d{1,2}\\s?\\(?\\d{3}\\)?[\\s.-]?\\d{3}[\\s.-]?\\d{4}", flags: "g" },
];

export default function RegexTesterPage() {
  const [pattern, setPattern] = useState("[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}");
  const [flags, setFlags] = useState({ g: true, i: true, m: false, s: false });
  const [testString, setTestString] = useState(SAMPLE_TEXT);

  const flagStr = useMemo(() => {
    return Object.entries(flags)
      .filter(([_, active]) => active)
      .map(([f]) => f)
      .join("");
  }, [flags]);

  const matchResults = useMemo(() => {
    if (!pattern.trim()) return { matches: [], error: null };
    try {
      const regex = new RegExp(pattern, flagStr);
      const matches: { text: string; index: number; groups?: string[] }[] = [];

      if (flags.g) {
        let match;
        while ((match = regex.exec(testString)) !== null) {
          matches.push({
            text: match[0],
            index: match.index,
            groups: match.slice(1),
          });
          if (match.index === regex.lastIndex) regex.lastIndex++;
        }
      } else {
        const match = regex.exec(testString);
        if (match) {
          matches.push({
            text: match[0],
            index: match.index,
            groups: match.slice(1),
          });
        }
      }
      return { matches, error: null };
    } catch (err: unknown) {
      if (err instanceof Error) {
        return { matches: [], error: err.message };
      }
      return { matches: [], error: "Invalid Regex" };
    }
  }, [pattern, flagStr, testString, flags.g]);

  const faqs: FAQItem[] = [
    {
      question: "What does the 'g' flag mean in regular expressions?",
      answer:
        "The 'g' (global) flag ensures the regex engine finds all matches in the text rather than stopping after the first occurrence.",
    },
    {
      question: "What does the 'i' flag do?",
      answer:
        "The 'i' (case-insensitive) flag makes letters match both uppercase and lowercase (e.g., 'a' matches both 'A' and 'a').",
    },
    {
      question: "Are my test strings sent to an API?",
      answer:
        "No. All regex matching runs directly in your browser's native V8 JavaScript engine.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <ToolHeader
        title="Regular Expression (Regex) Tester & Debugger"
        description="Test, validate, and debug regular expressions in real-time with instant match highlighting, flag toggles, and common preset patterns."
        category="developer"
      />

      <AdSlot type="leaderboard" slotId="dev-regex-top" />

      {/* Main Tool */}
      <div className="my-8 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm">
        {/* Preset chips */}
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500">Presets:</span>
          {COMMON_PATTERNS.map((p) => (
            <button
              key={p.name}
              onClick={() => {
                setPattern(p.pattern);
                setFlags({ ...flags, g: true });
              }}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-700 hover:border-indigo-400 hover:text-indigo-600"
            >
              {p.name}
            </button>
          ))}
        </div>

        {/* Pattern Input & Flags */}
        <div className="mb-6 space-y-3">
          <label className="text-xs font-semibold text-slate-700">
            Regex Pattern
          </label>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1 flex items-center rounded-xl border border-slate-200 bg-slate-50/50">
              <span className="pl-3 font-mono text-slate-400">/</span>
              <input
                type="text"
                value={pattern}
                onChange={(e) => setPattern(e.target.value)}
                placeholder="Enter regex pattern..."
                className="w-full bg-transparent px-2 py-2.5 font-mono text-xs text-slate-900 outline-none"
              />
              <span className="pr-3 font-mono text-slate-400">/{flagStr}</span>
            </div>

            {/* Flag Toggles */}
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-1.5">
              {(["g", "i", "m", "s"] as const).map((flag) => (
                <label
                  key={flag}
                  className={`flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-xs font-mono font-bold transition ${
                    flags[flag]
                      ? "bg-indigo-600 text-white"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  <input
                    type="checkbox"
                    className="hidden"
                    checked={flags[flag]}
                    onChange={(e) => setFlags({ ...flags, [flag]: e.target.checked })}
                  />
                  <span>{flag}</span>
                </label>
              ))}
            </div>
          </div>

          {matchResults.error && (
            <div className="rounded-lg bg-rose-50 p-2 text-xs font-mono text-rose-600">
              Error: {matchResults.error}
            </div>
          )}
        </div>

        {/* Test String & Output Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700">
                Test Text
              </span>
              <span className="text-[11px] text-slate-400">Target string</span>
            </div>
            <textarea
              rows={10}
              value={testString}
              onChange={(e) => setTestString(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 p-3 font-mono text-xs text-slate-900 outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700">
                Matches ({matchResults.matches.length})
              </span>
              <span className="text-[11px] text-emerald-500 font-medium">Real-time Evaluation</span>
            </div>
            <div className="h-[200px] overflow-auto rounded-2xl border border-slate-200 bg-slate-900 p-3 font-mono text-xs text-slate-200">
              {matchResults.matches.length > 0 ? (
                <div className="space-y-2">
                  {matchResults.matches.map((m, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg bg-slate-800/90 p-2 border border-slate-700/60"
                    >
                      <div className="flex items-center justify-between text-slate-400 text-[10px] mb-1">
                        <span>Match #{idx + 1} (Index: {m.index})</span>
                      </div>
                      <span className="text-emerald-400 font-semibold">{m.text}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-slate-500">
                  No matches found for current pattern and flags
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <ToolSEOContent
        toolName="Regular Expression Tester"
        overview="Regular expressions (regex) are essential pattern matching syntax used across JavaScript, Python, PHP, Go, and SQL. This interactive tester provides instant feedback as you write your expression."
        steps={[
          { title: "Select or Write Pattern", desc: "Type your regular expression into the pattern input or click a preset shortcut." },
          { title: "Toggle Flags", desc: "Enable 'g' for global matching, 'i' for case-insensitivity, and 'm' for multi-line mode." },
          { title: "Inspect Matches", desc: "View every match index, match string, and extracted capture groups." },
        ]}
        features={[
          { title: "Real-time Native Execution", desc: "Zero compilation lag using native browser regex." },
          { title: "Preset Library", desc: "Includes verified regex patterns for email, IPv4, dates, and phone numbers." },
        ]}
      />

      <ToolFAQ items={faqs} toolName="Regex Tester" />

      <AdSlot type="in-content" slotId="dev-regex-bottom" />
    </div>
  );
}

