import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Compound Interest Calculator - Free & Private Online Tool",
  description: "Calculate investment growth over time with monthly contributions and inflation adjustments.",
  keywords: ["compound interest", "investment", "wealth", "savings", "future value", "401k", "inflation"],
  openGraph: {
    title: "Compound Interest Calculator | OmniTools",
    description: "Calculate investment growth over time with monthly contributions and inflation adjustments.",
    url: "https://omnitoolshub.com/tools/finance/compound-interest-calculator",
    type: "website",
  },
  alternates: {
    canonical: "https://omnitoolshub.com/tools/finance/compound-interest-calculator",
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
