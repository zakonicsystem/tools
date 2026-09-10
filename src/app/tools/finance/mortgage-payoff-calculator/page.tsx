"use client";

import { useState, useMemo } from "react";
import ToolHeader from "@/components/common/ToolHeader";
import ToolSEOContent from "@/components/common/ToolSEOContent";
import ToolFAQ, { FAQItem } from "@/components/common/ToolFAQ";
import AdSlot from "@/components/ads/AdSlot";
import { formatCurrency } from "@/lib/utils";
import { Home, Sparkles, Clock, CheckCircle2 } from "lucide-react";

export default function MortgagePayoffPage() {
  const [loanAmount, setLoanAmount] = useState<number>(350000);
  const [interestRate, setInterestRate] = useState<number>(6.5);
  const [loanTermYears, setLoanTermYears] = useState<number>(30);
  const [extraMonthlyPayment, setExtraMonthlyPayment] = useState<number>(200);

  const calculation = useMemo(() => {
    const P = loanAmount;
    const r = interestRate / 100 / 12;
    const n = loanTermYears * 12;

    if (r === 0 || P === 0) {
      return {
        baseMonthly: 0,
        totalWithBase: 0,
        totalInterestBase: 0,
        monthsWithExtra: n,
        interestSaved: 0,
        yearsSaved: 0,
        monthsSaved: 0,
      };
    }

    // Standard Monthly Payment: M = P * [r(1+r)^n] / [(1+r)^n - 1]
    const baseMonthly = (P * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);
    const totalWithBase = baseMonthly * n;
    const totalInterestBase = totalWithBase - P;

    // Simulation with Extra Payment
    let balance = P;
    let monthsWithExtra = 0;
    let totalPaidWithExtra = 0;

    while (balance > 0 && monthsWithExtra < n) {
      monthsWithExtra++;
      const interestMonth = balance * r;
      let principalMonth = baseMonthly - interestMonth + extraMonthlyPayment;

      if (principalMonth > balance) {
        principalMonth = balance;
        totalPaidWithExtra += balance + interestMonth;
        balance = 0;
      } else {
        balance -= principalMonth;
        totalPaidWithExtra += baseMonthly + extraMonthlyPayment;
      }
    }

    const totalInterestWithExtra = totalPaidWithExtra - P;
    const interestSaved = Math.max(0, totalInterestBase - totalInterestWithExtra);
    const totalMonthsSaved = n - monthsWithExtra;
    const yearsSaved = Math.floor(totalMonthsSaved / 12);
    const monthsSaved = totalMonthsSaved % 12;

    return {
      baseMonthly,
      totalInterestBase,
      totalWithBase,
      monthsWithExtra,
      interestSaved,
      yearsSaved,
      monthsSaved,
      payoffYears: (monthsWithExtra / 12).toFixed(1),
    };
  }, [loanAmount, interestRate, loanTermYears, extraMonthlyPayment]);

  const faqs: FAQItem[] = [
    {
      question: "How does paying extra toward my mortgage principal save interest?",
      answer:
        "Every dollar paid in addition to your mandatory monthly payment goes directly toward reducing the loan principal balance. Because mortgage interest is calculated monthly against the remaining balance, a smaller balance means less interest charged every subsequent month.",
    },
    {
      question: "Is there any prepayment penalty for paying off a mortgage early?",
      answer:
        "Most modern conforming conventional mortgages (Fannie Mae / Freddie Mac) and FHA/VA loans do not have prepayment penalties. However, always review your promissory note or call your mortgage servicer to verify.",
    },
    {
      question: "Should I pay off my mortgage early or invest the money in stocks?",
      answer:
        "Paying off your mortgage gives a guaranteed, risk-free return equal to your mortgage interest rate (e.g., 6.5%). Investing in the stock market historically yields ~8-10% annually on average over long periods, but carries market volatility.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <ToolHeader
        title="Mortgage Payoff & Extra Payment Calculator"
        description="Calculate how much money you can save and how many years you can shave off your mortgage by adding extra monthly principal payments."
        category="finance"
      />

      <AdSlot type="leaderboard" slotId="finance-mortgage-top" />

      {/* Main Tool Grid */}
      <div className="my-8 grid gap-8 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm lg:grid-cols-12">
        {/* Input Column */}
        <div className="space-y-5 lg:col-span-5">
          <h2 className="text-base font-bold text-slate-900">
            Mortgage Details
          </h2>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Loan Amount (Principal)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                $
              </span>
              <input
                type="number"
                min="1000"
                step="5000"
                value={loanAmount}
                onChange={(e) => setLoanAmount(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2 pl-7 pr-3 text-xs text-slate-900 outline-none focus:border-emerald-500 focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Interest Rate (%)
              </label>
              <input
                type="number"
                min="0.1"
                max="25"
                step="0.125"
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2 px-3 text-xs text-slate-900 outline-none focus:border-emerald-500 focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Loan Term
              </label>
              <select
                value={loanTermYears}
                onChange={(e) => setLoanTermYears(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2 px-3 text-xs text-slate-900 outline-none focus:border-emerald-500 focus:bg-white"
              >
                <option value={15}>15 Years</option>
                <option value={20}>20 Years</option>
                <option value={30}>30 Years</option>
              </select>
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-4">
            <label className="mb-1 flex items-center justify-between text-xs font-bold text-emerald-800">
              <span>Extra Monthly Principal</span>
              <span>{formatCurrency(extraMonthlyPayment)}/mo</span>
            </label>
            <input
              type="range"
              min="0"
              max="1500"
              step="25"
              value={extraMonthlyPayment}
              onChange={(e) => setExtraMonthlyPayment(Number(e.target.value))}
              className="w-full accent-emerald-500"
            />
            <p className="mt-1 text-[11px] text-emerald-700">
              Applied directly toward your loan balance every month.
            </p>
          </div>
        </div>

        {/* Results Column */}
        <div className="flex flex-col justify-between rounded-2xl bg-slate-50 p-6 lg:col-span-7">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-600">
              <Sparkles className="h-4 w-4" />
              <span>Your Estimated Savings</span>
            </div>
            <div className="mt-1 text-3xl sm:text-4xl font-extrabold text-slate-900">
              {formatCurrency(calculation.interestSaved)} Saved
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Pay off your mortgage in <strong className="text-slate-900">{calculation.payoffYears} years</strong> instead of {loanTermYears} years ({calculation.yearsSaved} yrs {calculation.monthsSaved} mos earlier).
            </p>

            {/* Metrics */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-slate-200/80 bg-white p-4">
                <span className="text-[11px] font-medium text-slate-500">Standard Monthly P&I</span>
                <div className="mt-1 text-base font-bold text-slate-900">
                  {formatCurrency(calculation.baseMonthly)}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-white p-4">
                <span className="text-[11px] font-medium text-slate-500">New Monthly Total</span>
                <div className="mt-1 text-base font-bold text-emerald-600">
                  {formatCurrency(calculation.baseMonthly + extraMonthlyPayment)}
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-slate-200/80 bg-white p-4">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-500">Original Total Interest:</span>
                <span className="font-semibold text-slate-800">{formatCurrency(calculation.totalInterestBase)}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">Interest With Extra Payments:</span>
                <span className="font-bold text-emerald-600">{formatCurrency(calculation.totalInterestBase - calculation.interestSaved)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ToolSEOContent
        toolName="Mortgage Payoff & Extra Payment Calculator"
        overview="When you take out a home mortgage loan, the majority of your early payments go toward interest rather than principal. By paying a modest additional sum toward principal each month, you drastically shorten the compounding life of the loan and save tens of thousands of dollars in lifetime interest charges."
        steps={[
          {
            title: "Input Loan Balance & Rate",
            desc: "Provide your remaining mortgage balance and fixed interest rate percentage.",
          },
          {
            title: "Specify Extra Contribution",
            desc: "Use the slider to see the immediate effect of adding an extra $50, $100, or $200 per month.",
          },
          {
            title: "Review Interest Saved & Payoff Date",
            desc: "Watch the payoff date advance years into the future with real-time interest savings calculated instantly.",
          },
        ]}
        features={[
          {
            title: "Standard Amortization Math",
            desc: "Accurately replicates bank-grade monthly interest and principal split formulas.",
          },
          {
            title: "Time Freedom Quantification",
            desc: "See exactly how many years and months of mortgage payments you eliminate from your life.",
          },
          {
            title: "100% Private & Safe",
            desc: "No mortgage quotes, no personal info required, no sales calls.",
          },
        ]}
      />

      <ToolFAQ items={faqs} toolName="Mortgage Payoff" />

      <AdSlot type="in-content" slotId="finance-mortgage-bottom" />
    </div>
  );
}

