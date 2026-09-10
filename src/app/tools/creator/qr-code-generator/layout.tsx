import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Custom QR Code Generator - Free & Private Online Tool",
  description: "Generate high-resolution custom QR codes for URLs, WiFi networks, vCards, or text with color controls.",
  keywords: ["qr code", "qr generator", "wifi qr", "custom qr", "download qr"],
  openGraph: {
    title: "Custom QR Code Generator | OmniTools",
    description: "Generate high-resolution custom QR codes for URLs, WiFi networks, vCards, or text with color controls.",
    url: "https://omnitoolshub.com/tools/creator/qr-code-generator",
    type: "website",
  },
  alternates: {
    canonical: "https://omnitoolshub.com/tools/creator/qr-code-generator",
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
