"use client";

import { useState } from "react";
import ToolHeader from "@/components/common/ToolHeader";
import ToolSEOContent from "@/components/common/ToolSEOContent";
import ToolFAQ, { FAQItem } from "@/components/common/ToolFAQ";
import AdSlot from "@/components/ads/AdSlot";
import { formatCurrency } from "@/lib/utils";
import { Receipt, Users, DollarSign } from "lucide-react";

export default function TipCalculatorPage() {
  const [billAmount, setBillAmount] = useState<number>(85.5);
  const [tipPercentage, setTipPercentage] = useState<number>(18);
  const [people, setPeople] = useState<number>(3);

  const tipTotal = (billAmount * tipPercentage) / 100;
  const grandTotal = billAmount + tipTotal;
  const tipPerPerson = people > 0 ? tipTotal / people : 0;
  const totalPerPerson = people > 0 ? grandTotal / people : 0;

  const faqs: FAQItem[] = [
    {
      question: "What is standard tipping etiquette in restaurants?",
      answer:
        "In the United States and Canada, 15% is standard for adequate service, 18% to 20% for good or attentive service, and 22%+ for exceptional dining experiences. In many European and Asian countries, service is included in the bill or rounded up.",
    },
    {
      question: "Should tip be calculated before or after sales tax?",
      answer:
        "Historically and etiquette-wise, tips are calculated on the pre-tax food and beverage subtotal, though many automated POS card terminals calculate tip on the post-tax total.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <ToolHeader
        title="Tip & Bill Split Calculator"
        description="Calculate restaurant tips and split group dining bills evenly among friends with custom percentage presets."
        category="finance"
      />

      <AdSlot type="leaderboard" slotId="finance-tip-top" />

      <div className="my-8 grid gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:grid-cols-12">
        {/* Input Column */}
        <div className="space-y-5 lg:col-span-6">
          <h2 className="text-base font-bold text-slate-900">
            Bill Details
          </h2>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Bill Total ($)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400 font-bold">$</span>
              <input
                type="number"
                min="0"
                step="0.5"
                value={billAmount}
                onChange={(e) => setBillAmount(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-8 pr-4 text-base font-bold text-slate-900 outline-none focus:border-indigo-600 focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-slate-700">
              Tip Percentage: <span className="text-indigo-600">{tipPercentage}%</span>
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[10, 15, 18, 20, 25].map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => setTipPercentage(pct)}
                  className={`rounded-xl py-2 text-xs font-bold transition ${
                    tipPercentage === pct
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {pct}%
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1 flex items-center justify-between text-xs font-semibold text-slate-700">
              <span>Split Between People</span>
              <span className="text-indigo-600 font-bold">{people} {people === 1 ? "person" : "people"}</span>
            </label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPeople(Math.max(1, people - 1))}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 font-bold text-slate-700 hover:bg-slate-100"
              >
                -
              </button>
              <input
                type="range"
                min="1"
                max="30"
                value={people}
                onChange={(e) => setPeople(Number(e.target.value))}
                className="flex-1 accent-indigo-600"
              />
              <button
                type="button"
                onClick={() => setPeople(people + 1)}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 font-bold text-slate-700 hover:bg-slate-100"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Results Column */}
        <div className="flex flex-col justify-between rounded-3xl bg-slate-50 p-6 border border-slate-200/80 lg:col-span-6">
          <div>
            <div className="rounded-2xl bg-white p-5 shadow-sm border border-slate-200 mb-4 text-center">
              <span className="text-xs font-semibold uppercase text-slate-400 tracking-wider">
                Total Per Person
              </span>
              <div className="mt-1 text-4xl font-extrabold text-indigo-600">
                {formatCurrency(totalPerPerson)}
              </div>
              <span className="text-xs text-slate-500 mt-1 block">
                Includes {formatCurrency(tipPerPerson)} tip per person
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                <span className="text-[11px] font-medium text-slate-400">Total Tip</span>
                <div className="mt-0.5 text-lg font-bold text-emerald-600">
                  {formatCurrency(tipTotal)}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                <span className="text-[11px] font-medium text-slate-400">Bill + Tip Total</span>
                <div className="mt-0.5 text-lg font-bold text-slate-900">
                  {formatCurrency(grandTotal)}
                </div>
              </div>
            </div>
          </div>

          <div className="text-[11px] text-slate-400 text-center mt-4">
            Even split among <strong>{people} {people === 1 ? "person" : "people"}</strong>.
          </div>
        </div>
      </div>

      <ToolSEOContent
        toolName="Tip & Split Bill Calculator"
        overview="When dining with coworkers, family, or friends, dividing food and calculating fair gratuity shouldn't require mental gymnastics. This mobile-first tool calculates exact individual shares in seconds."
        steps={[
          { title: "Input Bill Total", desc: "Type in the final check amount from your restaurant bill or receipt." },
          { title: "Select Tip Percentage", desc: "Choose standard 15%, 18%, 20%, or 25% with one click." },
          { title: "Choose Number of Diners", desc: "Use the slider or +/- buttons to divide total costs evenly." },
        ]}
        features={[
          { title: "Instant Per-Person Breakdown", desc: "Shows exactly how much food cost and tip each diner owes." },
          { title: "Mobile Optimized", desc: "Designed for fast calculation on your smartphone at the restaurant table." },
        ]}
      />

      <ToolFAQ items={faqs} toolName="Tipping" />

      <AdSlot type="in-content" slotId="finance-tip-bottom" />
    </div>
  );
}

