"use client";

import { useState, useEffect } from "react";
import ToolHeader from "@/components/common/ToolHeader";
import ToolSEOContent from "@/components/common/ToolSEOContent";
import ToolFAQ, { FAQItem } from "@/components/common/ToolFAQ";
import AdSlot from "@/components/ads/AdSlot";
import { KeyRound, RefreshCw, Copy, Check, ShieldCheck } from "lucide-react";

function generateSecurePassword(
  length: number,
  useUpper: boolean,
  useLower: boolean,
  useNumbers: boolean,
  useSymbols: boolean
): string {
  const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lower = "abcdefghijklmnopqrstuvwxyz";
  const numbers = "0123456789";
  const symbols = "!@#$%^&*()_+~`|}{[]:;?><,./-=";

  let chars = "";
  if (useUpper) chars += upper;
  if (useLower) chars += lower;
  if (useNumbers) chars += numbers;
  if (useSymbols) chars += symbols;

  if (!chars) chars = lower + numbers;

  // Use Web Crypto for cryptographically secure randomness
  const array = new Uint32Array(length);
  window.crypto.getRandomValues(array);

  let password = "";
  for (let i = 0; i < length; i++) {
    password += chars[array[i] % chars.length];
  }
  return password;
}

export default function PasswordGeneratorPage() {
  const [length, setLength] = useState(16);
  const [useUpper, setUseUpper] = useState(true);
  const [useLower, setUseLower] = useState(true);
  const [useNumbers, setUseNumbers] = useState(true);
  const [useSymbols, setUseSymbols] = useState(true);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);

  const generate = () => {
    if (typeof window !== "undefined") {
      setPassword(generateSecurePassword(length, useUpper, useLower, useNumbers, useSymbols));
    }
  };

  useEffect(() => {
    generate();
  }, [length, useUpper, useLower, useNumbers, useSymbols]);

  const handleCopy = () => {
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Strength calculation
  const strength = (() => {
    let score = 0;
    if (length >= 12) score += 1;
    if (length >= 16) score += 1;
    if (useUpper && useLower) score += 1;
    if (useNumbers) score += 1;
    if (useSymbols) score += 1;

    if (score <= 2) return { label: "Weak", color: "bg-rose-500", text: "text-rose-600" };
    if (score <= 3) return { label: "Medium", color: "bg-amber-500", text: "text-amber-600" };
    if (score <= 4) return { label: "Strong", color: "bg-indigo-500", text: "text-indigo-600" };
    return { label: "Very Strong", color: "bg-emerald-500", text: "text-emerald-600" };
  })();

  const faqs: FAQItem[] = [
    {
      question: "Are these passwords generated securely?",
      answer:
        "Yes. We use the browser's native window.crypto.getRandomValues API, which sources cryptographically secure pseudo-random entropy from your operating system.",
    },
    {
      question: "Are generated passwords saved or stored anywhere?",
      answer:
        "No. They exist strictly in your local browser tab's memory and vanish the moment you close the tab. Nothing is ever sent to any remote server.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <ToolHeader
        title="Secure Random Password Generator"
        description="Generate cryptographically strong, uncrackable passwords using hardware-accelerated browser entropy."
        category="developer"
        badge="100% In-Browser & Secure"
      />

      <AdSlot type="leaderboard" slotId="dev-pwd-top" />

      <div className="my-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        {/* Password Display Box */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <span className="font-mono text-lg sm:text-xl font-bold text-slate-900 break-all select-all">
            {password}
          </span>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={generate}
              aria-label="Generate new password"
              className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-600 hover:bg-slate-100 hover:text-indigo-600 transition"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-indigo-700 active:scale-95 transition"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? "Copied!" : "Copy Password"}</span>
            </button>
          </div>
        </div>

        {/* Strength Meter */}
        <div className="mt-4 flex items-center justify-between text-xs">
          <span className="text-slate-500">
            Password Strength: <strong className={strength.text}>{strength.label}</strong>
          </span>
          <div className="flex gap-1">
            {[1, 2, 3, 4].map((bar) => (
              <div
                key={bar}
                className={`h-2 w-8 rounded-full transition-all ${
                  (strength.label === "Weak" && bar <= 1) ||
                  (strength.label === "Medium" && bar <= 2) ||
                  (strength.label === "Strong" && bar <= 3) ||
                  strength.label === "Very Strong"
                    ? strength.color
                    : "bg-slate-200"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Settings */}
        <div className="mt-8 space-y-5 border-t border-slate-100 pt-6">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1">
              <span>Password Length</span>
              <span className="text-indigo-600 font-bold text-sm">{length} characters</span>
            </div>
            <input
              type="range"
              min="8"
              max="64"
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "Uppercase (A-Z)", state: useUpper, set: setUseUpper },
              { label: "Lowercase (a-z)", state: useLower, set: setUseLower },
              { label: "Numbers (0-9)", state: useNumbers, set: setUseNumbers },
              { label: "Symbols (!@#$)", state: useSymbols, set: setUseSymbols },
            ].map((opt) => (
              <label
                key={opt.label}
                className={`flex cursor-pointer items-center justify-between rounded-xl border p-3 text-xs font-semibold transition ${
                  opt.state
                    ? "border-indigo-600 bg-indigo-50/60 text-indigo-900"
                    : "border-slate-200 bg-slate-50 text-slate-500"
                }`}
              >
                <span>{opt.label}</span>
                <input
                  type="checkbox"
                  checked={opt.state}
                  onChange={(e) => opt.set(e.target.checked)}
                  className="rounded text-indigo-600 focus:ring-indigo-500"
                />
              </label>
            ))}
          </div>
        </div>
      </div>

      <ToolSEOContent
        toolName="Secure Password Generator"
        overview="Weak passwords are the leading cause of security breaches. This tool utilizes hardware entropy from the Web Cryptography API to generate random character strings impervious to dictionary and brute-force attacks."
        steps={[
          { title: "Choose Length", desc: "Select 16 or more characters for maximum security." },
          { title: "Select Character Types", desc: "Include uppercase, lowercase, numbers, and special symbols." },
          { title: "Copy & Store", desc: "Copy the password into your password manager or login form." },
        ]}
        features={[
          { title: "Cryptographically Secure Entropy", desc: "Uses window.crypto.getRandomValues for true non-deterministic randomness." },
          { title: "Zero Telemetry", desc: "No passwords are logged, saved, or transmitted across the internet." },
        ]}
      />

      <ToolFAQ items={faqs} toolName="Password Security" />

      <AdSlot type="in-content" slotId="dev-pwd-bottom" />
    </div>
  );
}

