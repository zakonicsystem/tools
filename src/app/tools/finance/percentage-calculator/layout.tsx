import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Percentage Calculator (All-in-One) - Free & Private Online Tool",
  description: "Calculate what is X% of Y, percentage increase/decrease, and shopping sales discounts instantly.",
  keywords: ["percentage", "percent", "discount", "increase", "decrease", "math", "sales discount"],
  openGraph: {
    title: "Percentage Calculator (All-in-One) | OmniTools",
    description: "Calculate what is X% of Y, percentage increase/decrease, and shopping sales discounts instantly.",
    url: "https://omnitoolshub.com/tools/finance/percentage-calculator",
    type: "website",
  },
  alternates: {
    canonical: "https://omnitoolshub.com/tools/finance/percentage-calculator",
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
