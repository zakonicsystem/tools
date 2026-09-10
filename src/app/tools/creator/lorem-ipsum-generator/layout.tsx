import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lorem Ipsum Dummy Text Generator - Free & Private Online Tool",
  description: "Generate standard placeholder filler text by paragraphs, sentences, or word counts for design mockups.",
  keywords: ["lorem ipsum", "dummy text", "placeholder", "filler text", "mockup text"],
  openGraph: {
    title: "Lorem Ipsum Dummy Text Generator | OmniTools",
    description: "Generate standard placeholder filler text by paragraphs, sentences, or word counts for design mockups.",
    url: "https://omnitoolshub.com/tools/creator/lorem-ipsum-generator",
    type: "website",
  },
  alternates: {
    canonical: "https://omnitoolshub.com/tools/creator/lorem-ipsum-generator",
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
