import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tip & Bill Split Calculator - Free & Private Online Tool",
  description: "Calculate restaurant dining tips and split group meal costs evenly among diners with presets.",
  keywords: ["tip", "bill split", "restaurant", "gratuity", "split bill", "food"],
  openGraph: {
    title: "Tip & Bill Split Calculator | OmniTools",
    description: "Calculate restaurant dining tips and split group meal costs evenly among diners with presets.",
    url: "https://omnitoolshub.com/tools/finance/tip-calculator",
    type: "website",
  },
  alternates: {
    canonical: "https://omnitoolshub.com/tools/finance/tip-calculator",
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
