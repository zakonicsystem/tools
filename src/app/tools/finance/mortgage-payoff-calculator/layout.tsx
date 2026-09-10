import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mortgage Payoff & Extra Payment - Free & Private Online Tool",
  description: "Discover how much time and interest you save by making extra monthly principal payments.",
  keywords: ["mortgage", "home loan", "amortization", "interest saved", "extra payment", "real estate"],
  openGraph: {
    title: "Mortgage Payoff & Extra Payment | OmniTools",
    description: "Discover how much time and interest you save by making extra monthly principal payments.",
    url: "https://omnitoolshub.com/tools/finance/mortgage-payoff-calculator",
    type: "website",
  },
  alternates: {
    canonical: "https://omnitoolshub.com/tools/finance/mortgage-payoff-calculator",
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
