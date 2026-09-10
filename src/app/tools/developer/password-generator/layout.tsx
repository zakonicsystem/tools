import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Secure Password Generator - Free & Private Online Tool",
  description: "Generate cryptographically secure, random passwords with length and symbol customizers.",
  keywords: ["password", "generator", "random password", "secure", "crypto", "credentials"],
  openGraph: {
    title: "Secure Password Generator | OmniTools",
    description: "Generate cryptographically secure, random passwords with length and symbol customizers.",
    url: "https://omnitoolshub.com/tools/developer/password-generator",
    type: "website",
  },
  alternates: {
    canonical: "https://omnitoolshub.com/tools/developer/password-generator",
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
