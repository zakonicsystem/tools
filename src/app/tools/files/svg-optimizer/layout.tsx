import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SVG Optimizer & Viewer - Free & Private Online Tool",
  description: "Clean up SVG code, strip unwanted metadata and comments, minify size, and preview renders in real time.",
  keywords: ["svg", "svg optimizer", "minify svg", "clean svg", "vector"],
  openGraph: {
    title: "SVG Optimizer & Viewer | OmniTools",
    description: "Clean up SVG code, strip unwanted metadata and comments, minify size, and preview renders in real time.",
    url: "https://omnitoolshub.com/tools/files/svg-optimizer",
    type: "website",
  },
  alternates: {
    canonical: "https://omnitoolshub.com/tools/files/svg-optimizer",
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
