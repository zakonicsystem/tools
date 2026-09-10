"use client";

import { useState, useMemo } from "react";
import ToolHeader from "@/components/common/ToolHeader";
import ToolSEOContent from "@/components/common/ToolSEOContent";
import ToolFAQ, { FAQItem } from "@/components/common/ToolFAQ";
import AdSlot from "@/components/ads/AdSlot";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { DollarSign, Percent, Calendar, TrendingUp } from "lucide-react";

export default function CompoundInterestPage() {
  const [initialAmount, setInitialAmount] = useState<number>(10000);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(500);
  const [annualRate, setAnnualRate] = useState<number>(8);
  const [years, setYears] = useState<number>(20);
  const [compoundFrequency, setCompoundFrequency] = useState<number>(12); // monthly

  // Calculation logic
  const calculation = useMemo(() => {
    const P = initialAmount;
    const PMT = monthlyContribution;
    const r = annualRate / 100;
    const n = compoundFrequency;
    const t = years;

    let balance = P;
    let totalInvested = P;
    const yearlyBreakdown: {
      year: number;
      invested: number;
      interestEarned: number;
      totalBalance: number;
    }[] = [];

    for (let year = 1; year <= t; year++) {
      for (let month = 1; month <= 12; month++) {
        balance += PMT;
        totalInvested += PMT;
        // Apply compounding interest monthly
        balance *= 1 + r / 12;
      }
      yearlyBreakdown.push({
        year,
        invested: Math.round(totalInvested),
        interestEarned: Math.round(balance - totalInvested),
        totalBalance: Math.round(balance),
      });
    }

    const totalInterest = balance - totalInvested;

    return {
      finalBalance: balance,
      totalInvested,
      totalInterest,
      yearlyBreakdown,
    };
  }, [initialAmount, monthlyContribution, annualRate, years, compoundFrequency]);

  const faqs: FAQItem[] = [
    {
      question: "What is compound interest?",
      answer:
        "Compound interest is the interest you earn on both your original money (principal) and the interest that has accumulated over previous periods. Often described as 'interest on interest', it exponentially accelerates wealth growth over long horizons.",
    },
    {
      question: "What is the difference between simple interest and compound interest?",
      answer:
        "Simple interest is calculated exclusively on the principal amount. Compound interest adds your accumulated gains back into the calculation base, which means your returns grow exponentially faster each compounding cycle.",
    },
    {
      question: "How often does compound interest compound?",
      answer:
        "Interest can compound annually, semi-annually, quarterly, monthly, or daily. More frequent compounding generates slightly higher final returns over identical timeframes.",
    },
    {
      question: "What is the Rule of 72?",
      answer:
        "The Rule of 72 is a quick financial mental shortcut to estimate how many years it takes an investment to double: divide 72 by the annual interest rate (e.g., at 8% annual return, your money doubles approximately every 9 years: 72 / 8 = 9).",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <ToolHeader
        title="Compound Interest Calculator"
        description="Forecast the long-term exponential growth of your investments with recurring monthly contributions and visual year-by-year amortization."
        category="finance"
      />

      <AdSlot type="leaderboard" slotId="finance-compound-top" />

      {/* Main Interactive Tool */}
      <div className="my-8 grid gap-8 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm lg:grid-cols-12">
        {/* Controls Column */}
        <div className="space-y-5 lg:col-span-5">
          <h2 className="text-base font-bold text-slate-900">
            Investment Parameters
          </h2>

          <div>
            <label className="mb-1 flex items-center justify-between text-xs font-medium text-slate-700">
              <span>Initial Principal Amount</span>
              <span className="font-semibold text-slate-900">
                {formatCurrency(initialAmount)}
              </span>
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                $
              </span>
              <input
                type="number"
                min="0"
                step="500"
                value={initialAmount}
                onChange={(e) => setInitialAmount(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2 pl-7 pr-3 text-xs text-slate-900 outline-none focus:border-emerald-500 focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 flex items-center justify-between text-xs font-medium text-slate-700">
              <span>Monthly Recurring Contribution</span>
              <span className="font-semibold text-slate-900">
                {formatCurrency(monthlyContribution)}/mo
              </span>
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                $
              </span>
              <input
                type="number"
                min="0"
                step="50"
                value={monthlyContribution}
                onChange={(e) => setMonthlyContribution(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2 pl-7 pr-3 text-xs text-slate-900 outline-none focus:border-emerald-500 focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 flex items-center justify-between text-xs font-medium text-slate-700">
              <span>Estimated Annual Return Rate (%)</span>
              <span className="font-semibold text-slate-900">
                {annualRate}%
              </span>
            </label>
            <div className="relative">
              <input
                type="number"
                min="0.1"
                max="50"
                step="0.5"
                value={annualRate}
                onChange={(e) => setAnnualRate(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2 pl-3 pr-7 text-xs text-slate-900 outline-none focus:border-emerald-500 focus:bg-white"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                %
              </span>
            </div>
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between text-xs font-medium text-slate-700">
              <span>Investment Time Horizon</span>
              <span className="font-semibold text-slate-900">
                {years} Years
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="50"
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full accent-emerald-500"
            />
          </div>
        </div>

        {/* Results Column */}
        <div className="flex flex-col justify-between rounded-2xl bg-slate-50 p-6 lg:col-span-7">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Projected Total Value (After {years} Years)
            </span>
            <div className="mt-1 text-3xl sm:text-4xl font-extrabold text-emerald-600">
              {formatCurrency(calculation.finalBalance)}
            </div>

            {/* Metric Summary Cards */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-slate-200/80 bg-white p-4">
                <span className="text-[11px] font-medium text-slate-500">Total Principal Invested</span>
                <div className="mt-1 text-lg font-bold text-slate-900">
                  {formatCurrency(calculation.totalInvested)}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-white p-4">
                <span className="text-[11px] font-medium text-slate-500">Total Compound Interest</span>
                <div className="mt-1 text-lg font-bold text-emerald-600">
                  +{formatCurrency(calculation.totalInterest)}
                </div>
              </div>
            </div>

            {/* Growth Visual Bar */}
            <div className="mt-6">
              <div className="mb-1 flex justify-between text-xs text-slate-500">
                <span>Principal ({Math.round((calculation.totalInvested / calculation.finalBalance) * 100)}%)</span>
                <span>Interest ({Math.round((calculation.totalInterest / calculation.finalBalance) * 100)}%)</span>
              </div>
              <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  style={{
                    width: `${(calculation.totalInvested / calculation.finalBalance) * 100}%`,
                  }}
                  className="bg-slate-400 transition-all duration-500"
                />
                <div
                  style={{
                    width: `${(calculation.totalInterest / calculation.finalBalance) * 100}%`,
                  }}
                  className="bg-emerald-500 transition-all duration-500"
                />
              </div>
            </div>
          </div>

          {/* Quick Schedule Preview */}
          <div className="mt-6 max-h-48 overflow-y-auto rounded-xl border border-slate-200 bg-white p-3 text-xs">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b text-slate-400">
                  <th className="pb-1.5 font-medium">Year</th>
                  <th className="pb-1.5 font-medium">Invested</th>
                  <th className="pb-1.5 font-medium">Interest</th>
                  <th className="pb-1.5 font-medium text-right">Balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {calculation.yearlyBreakdown.filter((_, i) => (i + 1) % 5 === 0 || i === calculation.yearlyBreakdown.length - 1).map((row) => (
                  <tr key={row.year}>
                    <td className="py-1.5 font-medium text-slate-700">Year {row.year}</td>
                    <td className="py-1.5 text-slate-500">{formatCurrency(row.invested)}</td>
                    <td className="py-1.5 text-emerald-600">+{formatCurrency(row.interestEarned)}</td>
                    <td className="py-1.5 text-right font-bold text-slate-900">{formatCurrency(row.totalBalance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* SEO Editorial Content */}
      <ToolSEOContent
        toolName="Compound Interest Calculator"
        overview="Compound interest is often called the 'Eighth Wonder of the World' because it enables your money to generate its own earnings continuously over time. This calculator allows you to model different savings rates, market yields, and investment durations to plan your retirement, emergency funds, or financial independence."
        steps={[
          {
            title: "Enter Starting Balance",
            desc: "Type in the initial lump sum you currently have saved or invested in your portfolio.",
          },
          {
            title: "Set Monthly Contribution",
            desc: "Specify how much you plan to add to your investment every month on a recurring schedule.",
          },
          {
            title: "Choose Time Horizon & Return",
            desc: "Select the expected annualized return rate (e.g. 7-10% for broad index funds) and total investment years.",
          },
        ]}
        features={[
          {
            title: "Monthly Recurring Compounding",
            desc: "Accurately calculates real-world monthly cash flow deposits compounded over 12 cycles annually.",
          },
          {
            title: "Instant Visual Breakdown",
            desc: "See exact ratios comparing your hard-earned deposited capital versus pure compounding interest gains.",
          },
          {
            title: "100% Private & In-Browser",
            desc: "Your personal financial numbers and calculations never leave your device.",
          },
          {
            title: "Amortization Table",
            desc: "Review 5-year milestones and final balance projections at a glance.",
          },
        ]}
        technicalDetails={
          <div>
            <p className="mb-2">
              The future value with recurring monthly deposits is calculated using the formula:
            </p>
            <code className="block rounded-lg bg-slate-100 p-2 font-mono text-[11px] text-slate-800">
              A = P * (1 + r/n)^(nt) + PMT * [((1 + r/n)^(nt) - 1) / (r/n)]
            </code>
            <p className="mt-2 text-slate-500">
              Where <strong>A</strong> is the final balance, <strong>P</strong> is initial principal, <strong>r</strong> is annual interest rate in decimals, <strong>n</strong> is compounding frequency per year, <strong>t</strong> is total years, and <strong>PMT</strong> is monthly contribution.
            </p>
          </div>
        }
        useCases={[
          "Retirement 401(k) and IRA growth projection",
          "College savings plan (529 fund) modeling",
          "Understanding the cost of delaying investing",
          "Comparing High-Yield Savings Account (HYSA) vs. Stock Index Funds",
        ]}
      />

      <ToolFAQ items={faqs} toolName="Compound Interest" />

      <AdSlot type="in-content" slotId="finance-compound-bottom" />
    </div>
  );
}

