import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "JSON to TypeScript Interface - Free & Private Online Tool",
  description: "Instantly transform raw JSON payloads into clean, type-safe TypeScript interfaces and types.",
  keywords: ["json", "typescript", "type generator", "interface", "converter", "api"],
  openGraph: {
    title: "JSON to TypeScript Interface | OmniTools",
    description: "Instantly transform raw JSON payloads into clean, type-safe TypeScript interfaces and types.",
    url: "https://omnitoolshub.com/tools/developer/json-to-typescript",
    type: "website",
  },
  alternates: {
    canonical: "https://omnitoolshub.com/tools/developer/json-to-typescript",
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
