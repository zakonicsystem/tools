import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Crypto & Stock DCA Calculator - Free & Private Online Tool",
  description: "Simulate Dollar-Cost Averaging strategy versus lump sum investing for Bitcoin, ETH, or stocks.",
  keywords: ["dca", "dollar cost averaging", "crypto", "bitcoin", "stocks", "recurring investment"],
  openGraph: {
    title: "Crypto & Stock DCA Calculator | OmniTools",
    description: "Simulate Dollar-Cost Averaging strategy versus lump sum investing for Bitcoin, ETH, or stocks.",
    url: "https://omnitoolshub.com/tools/finance/crypto-dca-calculator",
    type: "website",
  },
  alternates: {
    canonical: "https://omnitoolshub.com/tools/finance/crypto-dca-calculator",
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
