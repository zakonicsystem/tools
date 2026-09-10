import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Regex Tester & Explainer - Free & Private Online Tool",
  description: "Test regular expressions in real-time with instant match highlighting, flag toggles, and cheatsheet.",
  keywords: ["regex", "regular expression", "tester", "pattern", "match", "flags"],
  openGraph: {
    title: "Regex Tester & Explainer | OmniTools",
    description: "Test regular expressions in real-time with instant match highlighting, flag toggles, and cheatsheet.",
    url: "https://omnitoolshub.com/tools/developer/regex-tester",
    type: "website",
  },
  alternates: {
    canonical: "https://omnitoolshub.com/tools/developer/regex-tester",
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
