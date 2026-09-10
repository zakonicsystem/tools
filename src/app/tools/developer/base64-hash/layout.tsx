import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Base64 & Hash Generator - Free & Private Online Tool",
  description: "Encode/decode Base64 strings and generate SHA-256, SHA-512, and MD5 hashes using Web Crypto.",
  keywords: ["base64", "hash", "sha256", "encode", "decode", "crypto", "checksum"],
  openGraph: {
    title: "Base64 & Hash Generator | OmniTools",
    description: "Encode/decode Base64 strings and generate SHA-256, SHA-512, and MD5 hashes using Web Crypto.",
    url: "https://omnitoolshub.com/tools/developer/base64-hash",
    type: "website",
  },
  alternates: {
    canonical: "https://omnitoolshub.com/tools/developer/base64-hash",
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
