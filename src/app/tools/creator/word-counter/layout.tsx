import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Word, Character & Reading Time - Free & Private Online Tool",
  description: "Analyze word count, character count, estimated reading time, speaking duration, and keyword frequencies.",
  keywords: ["word count", "character counter", "reading time", "speaking time", "essay", "text stats"],
  openGraph: {
    title: "Word, Character & Reading Time | OmniTools",
    description: "Analyze word count, character count, estimated reading time, speaking duration, and keyword frequencies.",
    url: "https://omnitoolshub.com/tools/creator/word-counter",
    type: "website",
  },
  alternates: {
    canonical: "https://omnitoolshub.com/tools/creator/word-counter",
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
