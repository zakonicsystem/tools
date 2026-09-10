import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Text Case Converter & Cleaner - Free & Private Online Tool",
  description: "Convert text into UPPERCASE, lowercase, Title Case, camelCase, snake_case, kebab-case, or clean whitespace.",
  keywords: ["case converter", "title case", "camelcase", "snake_case", "slugify", "text clean"],
  openGraph: {
    title: "Text Case Converter & Cleaner | OmniTools",
    description: "Convert text into UPPERCASE, lowercase, Title Case, camelCase, snake_case, kebab-case, or clean whitespace.",
    url: "https://omnitoolshub.com/tools/creator/case-converter",
    type: "website",
  },
  alternates: {
    canonical: "https://omnitoolshub.com/tools/creator/case-converter",
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
