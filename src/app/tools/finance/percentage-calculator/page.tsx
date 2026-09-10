"use client";

import { useState } from "react";
import ToolHeader from "@/components/common/ToolHeader";
import ToolSEOContent from "@/components/common/ToolSEOContent";
import ToolFAQ, { FAQItem } from "@/components/common/ToolFAQ";
import AdSlot from "@/components/ads/AdSlot";
import { Percent, ArrowRight, Sparkles } from "lucide-react";

export default function PercentageCalculatorPage() {
  // Mode 1: What is X% of Y?
  const [val1A, setVal1A] = useState<number>(15);
  const [val1B, setVal1B] = useState<number>(250);
  const res1 = (val1A * val1B) / 100;

  // Mode 2: X is what % of Y?
  const [val2A, setVal2A] = useState<number>(45);
  const [val2B, setVal2B] = useState<number>(200);
  const res2 = val2B !== 0 ? (val2A / val2B) * 100 : 0;

  // Mode 3: % Increase / Decrease from X to Y
  const [val3A, setVal3A] = useState<number>(120);
  const [val3B, setVal3B] = useState<number>(150);
  const res3 = val3A !== 0 ? ((val3B - val3A) / val3A) * 100 : 0;

  // Mode 4: Discount Calculator (Original Price - X%)
  const [price, setPrice] = useState<number>(80);
  const [discount, setDiscount] = useState<number>(20);
  const discountAmount = (price * discount) / 100;
  const finalPrice = price - discountAmount;

  const faqs: FAQItem[] = [
    {
      question: "How do you calculate percentage of a number?",
      answer:
        "To find X% of Y, multiply the number Y by the percentage X, then divide the result by 100. For example, 15% of 200 = (15 × 200) / 100 = 30.",
    },
    {
      question: "How do you calculate percentage increase or decrease?",
      answer:
        "Subtract the old value from the new value, divide by the absolute old value, and multiply by 100: ((New - Old) / Old) × 100.",
    },
    {
      question: "What is the formula for calculating sales discounts?",
      answer:
        "Discount Amount = Original Price × (Discount % / 100). The final price is Original Price minus Discount Amount.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <ToolHeader
        title="Percentage Calculator (All-in-One)"
        description="Quickly calculate percentages, find percentage increases or decreases, and calculate retail sale discounts instantly."
        category="finance"
      />

      <AdSlot type="leaderboard" slotId="finance-pct-top" />

      <div className="my-8 grid gap-6 md:grid-cols-2">
        {/* Card 1: What is X% of Y? */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <div className="rounded-xl bg-indigo-50 p-2 text-indigo-600">
              <Percent className="h-4 w-4" />
            </div>
            <h3 className="text-sm font-bold text-slate-900">What is X% of Y?</h3>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span>What is</span>
            <input
              type="number"
              value={val1A}
              onChange={(e) => setVal1A(Number(e.target.value))}
              className="w-20 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-bold text-slate-900 outline-none focus:border-indigo-600 focus:bg-white"
            />
            <span>% of</span>
            <input
              type="number"
              value={val1B}
              onChange={(e) => setVal1B(Number(e.target.value))}
              className="w-24 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-bold text-slate-900 outline-none focus:border-indigo-600 focus:bg-white"
            />
          </div>

          <div className="mt-4 rounded-2xl bg-slate-50 p-4 border border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">Answer:</span>
            <span className="text-2xl font-black text-indigo-600">{res1.toLocaleString()}</span>
          </div>
        </div>

        {/* Card 2: X is what % of Y? */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <div className="rounded-xl bg-emerald-50 p-2 text-emerald-600">
              <Percent className="h-4 w-4" />
            </div>
            <h3 className="text-sm font-bold text-slate-900">X is what % of Y?</h3>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <input
              type="number"
              value={val2A}
              onChange={(e) => setVal2A(Number(e.target.value))}
              className="w-20 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-bold text-slate-900 outline-none focus:border-emerald-600 focus:bg-white"
            />
            <span>is what % of</span>
            <input
              type="number"
              value={val2B}
              onChange={(e) => setVal2B(Number(e.target.value))}
              className="w-24 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-bold text-slate-900 outline-none focus:border-emerald-600 focus:bg-white"
            />
          </div>

          <div className="mt-4 rounded-2xl bg-slate-50 p-4 border border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">Answer:</span>
            <span className="text-2xl font-black text-emerald-600">{res2.toFixed(2)}%</span>
          </div>
        </div>

        {/* Card 3: % Increase / Decrease */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <div className="rounded-xl bg-amber-50 p-2 text-amber-600">
              <Percent className="h-4 w-4" />
            </div>
            <h3 className="text-sm font-bold text-slate-900">Percentage Change (From X to Y)</h3>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span>From</span>
            <input
              type="number"
              value={val3A}
              onChange={(e) => setVal3A(Number(e.target.value))}
              className="w-20 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-bold text-slate-900 outline-none focus:border-amber-600 focus:bg-white"
            />
            <span>to</span>
            <input
              type="number"
              value={val3B}
              onChange={(e) => setVal3B(Number(e.target.value))}
              className="w-24 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-bold text-slate-900 outline-none focus:border-amber-600 focus:bg-white"
            />
          </div>

          <div className="mt-4 rounded-2xl bg-slate-50 p-4 border border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">Percentage Difference:</span>
            <span
              className={`text-2xl font-black ${
                res3 >= 0 ? "text-emerald-600" : "text-rose-600"
              }`}
            >
              {res3 >= 0 ? `+${res3.toFixed(2)}%` : `${res3.toFixed(2)}%`}
            </span>
          </div>
        </div>

        {/* Card 4: Discount & Sale Price */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <div className="rounded-xl bg-violet-50 p-2 text-violet-600">
              <Percent className="h-4 w-4" />
            </div>
            <h3 className="text-sm font-bold text-slate-900">Discount & Sale Price Calculator</h3>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs mb-3">
            <div>
              <label className="block mb-1 font-medium text-slate-600">Original Price ($)</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-bold text-slate-900 outline-none focus:border-violet-600 focus:bg-white"
              />
            </div>
            <div>
              <label className="block mb-1 font-medium text-slate-600">Discount (%)</label>
              <input
                type="number"
                value={discount}
                onChange={(e) => setDiscount(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-bold text-slate-900 outline-none focus:border-violet-600 focus:bg-white"
              />
            </div>
          </div>

          <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100 flex items-center justify-between">
            <div>
              <span className="text-[11px] text-slate-400">You Save: ${discountAmount.toFixed(2)}</span>
              <div className="text-xs font-semibold text-slate-700">Final Price:</div>
            </div>
            <span className="text-2xl font-black text-violet-600">${finalPrice.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <ToolSEOContent
        toolName="Percentage Calculator"
        overview="Percentages are fundamental to daily life: retail sales discounts, business profit margins, test scores, real estate commissions, and tipping at restaurants. This all-in-one suite solves any percentage question instantly."
        steps={[
          { title: "Select Calculation Mode", desc: "Choose whether you need a basic percentage, a percentage change, or a sales discount." },
          { title: "Input Numbers", desc: "Enter your starting numbers in the clean input boxes." },
          { title: "Instant Live Answers", desc: "Answers update smoothly in real time without refreshing the page." },
        ]}
        features={[
          { title: "4-in-1 Math Suite", desc: "Covers base percentages, ratios, relative growth, and shopping discounts." },
          { title: "Instant Feedback", desc: "No submit buttons required — calculation evaluates as you type." },
        ]}
      />

      <ToolFAQ items={faqs} toolName="Percentages" />

      <AdSlot type="in-content" slotId="finance-pct-bottom" />
    </div>
  );
}

