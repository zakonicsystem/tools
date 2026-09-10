import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "URL Percent Encoder & Decoder - Free & Private Online Tool",
  description: "Safely encode special characters or decode query parameters and URI components.",
  keywords: ["url", "encode", "decode", "uri", "percent encoding", "query params"],
  openGraph: {
    title: "URL Percent Encoder & Decoder | OmniTools",
    description: "Safely encode special characters or decode query parameters and URI components.",
    url: "https://omnitoolshub.com/tools/developer/url-encoder-decoder",
    type: "website",
  },
  alternates: {
    canonical: "https://omnitoolshub.com/tools/developer/url-encoder-decoder",
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
