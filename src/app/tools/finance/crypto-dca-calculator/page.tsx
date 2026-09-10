"use client";

import { useState, useMemo } from "react";
import ToolHeader from "@/components/common/ToolHeader";
import ToolSEOContent from "@/components/common/ToolSEOContent";
import ToolFAQ, { FAQItem } from "@/components/common/ToolFAQ";
import AdSlot from "@/components/ads/AdSlot";
import { formatCurrency } from "@/lib/utils";
import { Coins, Sparkles, TrendingUp } from "lucide-react";

export default function CryptoDcaPage() {
  const [recurringAmount, setRecurringAmount] = useState<number>(100);
  const [frequency, setFrequency] = useState<"weekly" | "biweekly" | "monthly">("weekly");
  const [durationYears, setDurationYears] = useState<number>(3);
  const [annualGrowthRate, setAnnualGrowthRate] = useState<number>(35); // Volatile crypto/growth asset average

  const calculation = useMemo(() => {
    const periodsPerYear = frequency === "weekly" ? 52 : frequency === "biweekly" ? 26 : 12;
    const totalPeriods = periodsPerYear * durationYears;
    const totalInvested = recurringAmount * totalPeriods;

    const periodicRate = Math.pow(1 + annualGrowthRate / 100, 1 / periodsPerYear) - 1;

    // Future Value of recurring annuity
    const futureValue =
      periodicRate > 0
        ? recurringAmount * ((Math.pow(1 + periodicRate, totalPeriods) - 1) / periodicRate)
        : totalInvested;

    const totalProfit = futureValue - totalInvested;
    const roiPercentage = totalInvested > 0 ? (totalProfit / totalInvested) * 100 : 0;

    return {
      totalInvested,
      futureValue,
      totalProfit,
      roiPercentage: roiPercentage.toFixed(1),
      totalPeriods,
    };
  }, [recurringAmount, frequency, durationYears, annualGrowthRate]);

  const faqs: FAQItem[] = [
    {
      question: "What is Dollar-Cost Averaging (DCA)?",
      answer:
        "Dollar-Cost Averaging is an investment strategy where you divide the total amount to be invested into periodic purchases of a target asset (e.g., Bitcoin, Ethereum, S&P 500) regardless of the asset's price, reducing the impact of market volatility.",
    },
    {
      question: "Is DCA better than lump-sum investing in crypto?",
      answer:
        "In highly volatile assets like cryptocurrencies, DCA prevents the psychological mistake of buying at cyclical peaks and provides emotional discipline during steep bear market drawdowns.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <ToolHeader
        title="Crypto & Stock DCA Calculator"
        description="Simulate Dollar-Cost Averaging (DCA) returns for volatile assets like Bitcoin, Ethereum, and growth equities."
        category="finance"
      />

      <AdSlot type="leaderboard" slotId="finance-dca-top" />

      <div className="my-8 grid gap-8 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <h2 className="text-base font-bold text-slate-900">
            DCA Strategy Settings
          </h2>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Recurring Investment Amount ($)
            </label>
            <input
              type="number"
              min="5"
              step="25"
              value={recurringAmount}
              onChange={(e) => setRecurringAmount(Math.max(1, Number(e.target.value)))}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2 px-3 text-xs text-slate-900 outline-none focus:border-emerald-500 focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Frequency
              </label>
              <select
                value={frequency}
                onChange={(e) => setFrequency(e.target.value as "weekly" | "biweekly" | "monthly")}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2 px-3 text-xs text-slate-900 outline-none focus:border-emerald-500 focus:bg-white"
              >
                <option value="weekly">Every Week</option>
                <option value="biweekly">Every 2 Weeks</option>
                <option value="monthly">Every Month</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Duration (Years)
              </label>
              <select
                value={durationYears}
                onChange={(e) => setDurationYears(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2 px-3 text-xs text-slate-900 outline-none focus:border-emerald-500 focus:bg-white"
              >
                <option value={1}>1 Year</option>
                <option value={2}>2 Years</option>
                <option value={3}>3 Years</option>
                <option value={5}>5 Years</option>
                <option value={10}>10 Years</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 flex justify-between text-xs font-medium text-slate-700">
              <span>Expected Annualized Asset Growth (%)</span>
              <span className="font-semibold text-emerald-600">{annualGrowthRate}% / yr</span>
            </label>
            <input
              type="range"
              min="5"
              max="150"
              value={annualGrowthRate}
              onChange={(e) => setAnnualGrowthRate(Number(e.target.value))}
              className="w-full accent-emerald-500"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl bg-slate-50 p-6 lg:col-span-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Projected Portfolio Value
            </span>
            <div className="mt-1 text-4xl sm:text-5xl font-extrabold text-emerald-600">
              {formatCurrency(calculation.futureValue)}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-slate-200/80 bg-white p-4">
                <span className="text-[11px] font-medium text-slate-500">Total Out of Pocket</span>
                <div className="mt-1 text-lg font-bold text-slate-900">
                  {formatCurrency(calculation.totalInvested)}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-white p-4">
                <span className="text-[11px] font-medium text-slate-500">Total Capital Gains</span>
                <div className="mt-1 text-lg font-bold text-emerald-600">
                  +{formatCurrency(calculation.totalProfit)} ({calculation.roiPercentage}%)
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 text-xs text-slate-500">
            Simulated over <strong>{calculation.totalPeriods} automated recurring buys</strong>.
          </div>
        </div>
      </div>

      <ToolSEOContent
        toolName="Crypto & Stock DCA Calculator"
        overview="Dollar-Cost Averaging removes emotional market timing. Instead of guessing market tops and bottoms, systematic recurring purchases lower average cost basis during corrections."
        steps={[
          { title: "Choose Recurring Amount", desc: "Decide on an amount you can comfortably afford each cycle without touching emergency savings." },
          { title: "Select Purchase Interval", desc: "Weekly or bi-weekly DCA aligned with your payday is standard practice." },
          { title: "Model Long-Term Projections", desc: "Compare different realistic multi-year annualized growth horizons." },
        ]}
        features={[
          { title: "Automated Compounding Frequency", desc: "Calculates realistic periodic return compounding." },
          { title: "Risk Mitigation Modeling", desc: "Demonstrates the power of cost averaging over long holding windows." },
        ]}
      />

      <ToolFAQ items={faqs} toolName="Crypto DCA" />

      <AdSlot type="in-content" slotId="finance-dca-bottom" />
    </div>
  );
}

