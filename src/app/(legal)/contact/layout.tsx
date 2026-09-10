import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Feedback - OmniTools",
  description: "Contact the OmniTools engineering team for feature suggestions, bug reports, and support.",
  openGraph: {
    title: "Contact OmniTools",
    description: "Get in touch with the OmniTools team.",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

