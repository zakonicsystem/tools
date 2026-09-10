"use client";

import { useState, useMemo } from "react";
import ToolHeader from "@/components/common/ToolHeader";
import ToolSEOContent from "@/components/common/ToolSEOContent";
import ToolFAQ, { FAQItem } from "@/components/common/ToolFAQ";
import AdSlot from "@/components/ads/AdSlot";
import { formatCurrency } from "@/lib/utils";
import { Briefcase, Calculator, DollarSign } from "lucide-react";

export default function FreelanceRatePage() {
  const [targetTakeHome, setTargetTakeHome] = useState<number>(85000);
  const [annualExpenses, setAnnualExpenses] = useState<number>(6000);
  const [taxRate, setTaxRate] = useState<number>(25); // Self employment + income tax
  const [billableHoursPerWeek, setBillableHoursPerWeek] = useState<number>(25);
  const [vacationWeeks, setVacationWeeks] = useState<number>(4);
  const [profitMargin, setProfitMargin] = useState<number>(10); // Buffer for business growth

  const calculation = useMemo(() => {
    // Gross income needed to take home desired net after tax
    const grossIncomeNeeded = targetTakeHome / (1 - taxRate / 100);
    const totalRequired = (grossIncomeNeeded + annualExpenses) * (1 + profitMargin / 100);

    const workingWeeks = Math.max(1, 52 - vacationWeeks);
    const totalBillableHoursYear = workingWeeks * billableHoursPerWeek;

    const hourlyRate = totalBillableHoursYear > 0 ? totalRequired / totalBillableHoursYear : 0;
    const dailyRate = hourlyRate * (billableHoursPerWeek / 5);
    const monthlyGross = totalRequired / 12;

    return {
      hourlyRate: Math.ceil(hourlyRate),
      dailyRate: Math.ceil(dailyRate),
      monthlyGross: Math.ceil(monthlyGross),
      totalBillableHoursYear,
      workingWeeks,
      totalRequired: Math.ceil(totalRequired),
    };
  }, [targetTakeHome, annualExpenses, taxRate, billableHoursPerWeek, vacationWeeks, profitMargin]);

  const faqs: FAQItem[] = [
    {
      question: "Why should billable hours be lower than 40 hours per week?",
      answer:
        "Freelancers spend significant unbillable time on invoicing, administrative tasks, pitching clients, learning, and software maintenance. Most full-time consultants can only sustain 20 to 30 billable client hours weekly without burnout.",
    },
    {
      question: "How much should freelancers set aside for taxes?",
      answer:
        "In the US and Europe, freelancers generally pay both income tax and self-employment tax (social security / medicare). Setting aside 25% to 35% of all client payments in a dedicated tax savings account is strongly recommended.",
    },
    {
      question: "What is a profit buffer?",
      answer:
        "A profit buffer (usually 10-20%) accounts for unpaid invoices, dry spells between clients, hardware replacements, and retirement investments.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <ToolHeader
        title="Freelance Hourly & Day Rate Calculator"
        description="Calculate the exact minimum hourly and day rate you must charge clients to reach your desired take-home salary after taxes and business overhead."
        category="finance"
      />

      <AdSlot type="leaderboard" slotId="finance-freelance-top" />

      <div className="my-8 grid gap-8 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm lg:grid-cols-12">
        {/* Inputs */}
        <div className="space-y-4 lg:col-span-6">
          <h2 className="text-base font-bold text-slate-900">
            Financial & Work Targets
          </h2>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              Desired Annual Take-Home (Net Salary)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">$</span>
              <input
                type="number"
                step="5000"
                value={targetTakeHome}
                onChange={(e) => setTargetTakeHome(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2 pl-7 pr-3 text-xs text-slate-900 outline-none focus:border-emerald-500 focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Annual Business Overhead ($)
              </label>
              <input
                type="number"
                step="500"
                value={annualExpenses}
                onChange={(e) => setAnnualExpenses(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2 px-3 text-xs text-slate-900 outline-none focus:border-emerald-500 focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Estimated Tax Rate (%)
              </label>
              <input
                type="number"
                min="0"
                max="50"
                value={taxRate}
                onChange={(e) => setTaxRate(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2 px-3 text-xs text-slate-900 outline-none focus:border-emerald-500 focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Billable Hours / Week
              </label>
              <input
                type="number"
                min="5"
                max="50"
                value={billableHoursPerWeek}
                onChange={(e) => setBillableHoursPerWeek(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2 px-3 text-xs text-slate-900 outline-none focus:border-emerald-500 focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Vacation & Sick Weeks
              </label>
              <input
                type="number"
                min="0"
                max="20"
                value={vacationWeeks}
                onChange={(e) => setVacationWeeks(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2 px-3 text-xs text-slate-900 outline-none focus:border-emerald-500 focus:bg-white"
              />
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="flex flex-col justify-between rounded-2xl bg-slate-50 p-6 lg:col-span-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
              Recommended Minimum Hourly Rate
            </span>
            <div className="mt-1 text-4xl sm:text-5xl font-extrabold text-slate-900">
              {formatCurrency(calculation.hourlyRate)}
              <span className="text-sm font-normal text-slate-500"> / hour</span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-slate-200/80 bg-white p-4">
                <span className="text-[11px] font-medium text-slate-500">Equivalent Day Rate</span>
                <div className="mt-1 text-xl font-bold text-slate-900">
                  {formatCurrency(calculation.dailyRate)}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-white p-4">
                <span className="text-[11px] font-medium text-slate-500">Target Monthly Gross</span>
                <div className="mt-1 text-xl font-bold text-emerald-600">
                  {formatCurrency(calculation.monthlyGross)}
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-slate-200/80 bg-white p-3 text-xs text-slate-500">
              Based on <strong>{calculation.totalBillableHoursYear} billable hours</strong> across {calculation.workingWeeks} active client weeks per year.
            </div>
          </div>
        </div>
      </div>

      <ToolSEOContent
        toolName="Freelance Rate & Tax Calculator"
        overview="Transitioning from a traditional salary to freelancing or consulting requires accounting for self-employment taxes, healthcare, subscriptions, unbillable marketing hours, and unpaid vacation. This tool guarantees you price your services profitably."
        steps={[
          {
            title: "Set Net Take-Home Goal",
            desc: "Input what you actually want to put into your personal bank account after all taxes and business costs.",
          },
          {
            title: "Estimate Real Overhead",
            desc: "Include laptops, SaaS software, health insurance, accountant fees, and coworking expenses.",
          },
          {
            title: "Account for Non-Billable Hours",
            desc: "Most freelancers work 40 hours a week but only bill 20 to 25 hours to paying clients.",
          },
        ]}
        features={[
          {
            title: "Realistic Billable Capacity",
            desc: "Prevents underpricing by explicitly accounting for non-billable business operations.",
          },
          {
            title: "Built-in Tax Cushion",
            desc: "Pre-calculates gross billing targets needed to cover self-employment and income taxes.",
          },
        ]}
      />

      <ToolFAQ items={faqs} toolName="Freelance Rates" />

      <AdSlot type="in-content" slotId="finance-freelance-bottom" />
    </div>
  );
}

