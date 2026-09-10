import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CSS Glassmorphism & Shadow Generator - Free & Private Online Tool",
  description: "Create modern frosted glass UI components and multi-layered smooth box shadows with live CSS preview.",
  keywords: ["glassmorphism", "css", "box shadow", "frosted glass", "backdrop filter", "tailwind"],
  openGraph: {
    title: "CSS Glassmorphism & Shadow Generator | OmniTools",
    description: "Create modern frosted glass UI components and multi-layered smooth box shadows with live CSS preview.",
    url: "https://omnitoolshub.com/tools/developer/css-glassmorphism",
    type: "website",
  },
  alternates: {
    canonical: "https://omnitoolshub.com/tools/developer/css-glassmorphism",
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
