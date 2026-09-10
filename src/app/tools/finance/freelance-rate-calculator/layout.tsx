import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Freelance Hourly & Tax Estimator - Free & Private Online Tool",
  description: "Compute your target hourly rate based on desired take-home income, business expenses, and taxes.",
  keywords: ["freelance", "hourly rate", "consultant", "self employed", "take home pay", "tax"],
  openGraph: {
    title: "Freelance Hourly & Tax Estimator | OmniTools",
    description: "Compute your target hourly rate based on desired take-home income, business expenses, and taxes.",
    url: "https://omnitoolshub.com/tools/finance/freelance-rate-calculator",
    type: "website",
  },
  alternates: {
    canonical: "https://omnitoolshub.com/tools/finance/freelance-rate-calculator",
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
