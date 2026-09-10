"use client";

import { useState, useEffect } from "react";
import ToolHeader from "@/components/common/ToolHeader";
import ToolSEOContent from "@/components/common/ToolSEOContent";
import ToolFAQ, { FAQItem } from "@/components/common/ToolFAQ";
import AdSlot from "@/components/ads/AdSlot";
import { Clock, Copy, Check, RefreshCw } from "lucide-react";

export default function TimestampConverterPage() {
  const [currentEpoch, setCurrentEpoch] = useState<number>(0);
  const [inputEpoch, setInputEpoch] = useState<string>("1700000000");
  const [inputDate, setInputDate] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    setCurrentEpoch(Math.floor(Date.now() / 1000));
    const timer = setInterval(() => {
      setCurrentEpoch(Math.floor(Date.now() / 1000));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const epochToDate = (() => {
    const num = Number(inputEpoch.trim());
    if (isNaN(num) || !num) return { local: "Invalid timestamp", utc: "Invalid timestamp" };
    // Handle milliseconds vs seconds
    const ms = num > 1e11 ? num : num * 1000;
    const date = new Date(ms);
    if (isNaN(date.getTime())) return { local: "Invalid timestamp", utc: "Invalid timestamp" };
    return {
      local: date.toLocaleString(),
      utc: date.toUTCString(),
      relative: date.toISOString(),
    };
  })();

  const dateToEpoch = (() => {
    if (!inputDate) return { seconds: 0, ms: 0 };
    const date = new Date(inputDate);
    if (isNaN(date.getTime())) return { seconds: 0, ms: 0 };
    return {
      seconds: Math.floor(date.getTime() / 1000),
      ms: date.getTime(),
    };
  })();

  const handleCopyCurrent = () => {
    navigator.clipboard.writeText(currentEpoch.toString());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const faqs: FAQItem[] = [
    {
      question: "What is Unix Epoch Time?",
      answer:
        "Unix time (also known as POSIX time or Epoch time) is a system for tracking time defined as the number of elapsed seconds since 00:00:00 UTC on 1 January 1970 (not counting leap seconds).",
    },
    {
      question: "How do I know if a timestamp is in seconds or milliseconds?",
      answer:
        "Standard 10-digit Unix timestamps (e.g. 1700000000) are measured in seconds. 13-digit Unix timestamps (e.g. 1700000000000) are measured in milliseconds (standard in JavaScript `Date.now()`).",
    },
    {
      question: "What will happen during the Year 2038 problem (Y2038)?",
      answer:
        "On January 19, 2038, 32-bit signed integers will overflow because they exceed 2,147,483,647 seconds. Modern 64-bit systems are immune to this issue for hundreds of billions of years.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <ToolHeader
        title="Unix Epoch Timestamp Converter"
        description="Convert Unix timestamps in seconds or milliseconds into human-readable local and UTC dates, and vice versa."
        category="developer"
      />

      <AdSlot type="leaderboard" slotId="dev-time-top" />

      {/* Live Current Timestamp Banner */}
      <div className="my-6 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-3xl border border-indigo-200 bg-indigo-50/60 p-6">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-indigo-600 p-3 text-white shadow-sm">
            <Clock className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs font-semibold text-indigo-700 uppercase tracking-wider">
              Current Unix Epoch Time
            </span>
            <div className="font-mono text-3xl font-black text-indigo-950">
              {currentEpoch}
            </div>
          </div>
        </div>

        <button
          onClick={handleCopyCurrent}
          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-indigo-700 active:scale-95 transition"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? "Copied!" : "Copy Timestamp"}</span>
        </button>
      </div>

      <div className="my-8 grid gap-8 md:grid-cols-2">
        {/* Timestamp to Date */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 mb-3">
            Convert Timestamp to Date
          </h3>

          <div className="mb-4">
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Unix Timestamp (seconds or ms)
            </label>
            <input
              type="text"
              value={inputEpoch}
              onChange={(e) => setInputEpoch(e.target.value)}
              placeholder="e.g. 1700000000"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 font-mono text-xs text-slate-900 outline-none focus:border-indigo-600 focus:bg-white"
            />
          </div>

          <div className="space-y-3 rounded-2xl bg-slate-50 p-4 border border-slate-100 text-xs">
            <div>
              <span className="text-slate-400 block text-[11px]">Local Date & Time:</span>
              <strong className="text-slate-900 font-semibold">{epochToDate.local}</strong>
            </div>
            <div>
              <span className="text-slate-400 block text-[11px]">UTC / GMT Date:</span>
              <strong className="text-indigo-600 font-semibold">{epochToDate.utc}</strong>
            </div>
          </div>
        </div>

        {/* Date to Timestamp */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 mb-3">
            Convert Date to Unix Timestamp
          </h3>

          <div className="mb-4">
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Select Date & Time
            </label>
            <input
              type="datetime-local"
              value={inputDate}
              onChange={(e) => setInputDate(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 outline-none focus:border-indigo-600 focus:bg-white"
            />
          </div>

          <div className="space-y-3 rounded-2xl bg-slate-50 p-4 border border-slate-100 text-xs">
            <div>
              <span className="text-slate-400 block text-[11px]">Epoch Seconds:</span>
              <strong className="font-mono text-slate-900 font-semibold">
                {dateToEpoch.seconds || "Select a date above"}
              </strong>
            </div>
            <div>
              <span className="text-slate-400 block text-[11px]">Epoch Milliseconds:</span>
              <strong className="font-mono text-indigo-600 font-semibold">
                {dateToEpoch.ms || "Select a date above"}
              </strong>
            </div>
          </div>
        </div>
      </div>

      <ToolSEOContent
        toolName="Unix Timestamp Converter"
        overview="Every backend server, database, and API uses Unix timestamps to store timestamps uniformly across global timezones. This tool seamlessly translates cryptic 10-digit or 13-digit integers into local and UTC date formats."
        steps={[
          { title: "View Live Clock", desc: "Check the current Unix timestamp incrementing second-by-second." },
          { title: "Convert Timestamps", desc: "Paste any timestamp from MySQL, Postgres, MongoDB, or an API log." },
          { title: "Generate Timestamps", desc: "Select a human calendar date to find the corresponding Unix value." },
        ]}
        features={[
          { title: "Auto Millisecond Detection", desc: "Automatically distinguishes 10-digit second timestamps from 13-digit millisecond timestamps." },
          { title: "Dual Local and UTC Parsing", desc: "Prevents timezone confusion by displaying both local machine time and universal UTC." },
        ]}
      />

      <ToolFAQ items={faqs} toolName="Unix Timestamps" />

      <AdSlot type="in-content" slotId="dev-time-bottom" />
    </div>
  );
}

