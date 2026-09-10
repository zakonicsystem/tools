import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Social Media Image Ratio Previewer - Free & Private Online Tool",
  description: "Crop and test image dimensions against YouTube, Instagram, TikTok, Twitter/X, and LinkedIn aspect ratios.",
  keywords: ["aspect ratio", "social media crop", "instagram size", "youtube thumbnail", "tiktok 9:16"],
  openGraph: {
    title: "Social Media Image Ratio Previewer | OmniTools",
    description: "Crop and test image dimensions against YouTube, Instagram, TikTok, Twitter/X, and LinkedIn aspect ratios.",
    url: "https://omnitoolshub.com/tools/creator/social-aspect-ratio",
    type: "website",
  },
  alternates: {
    canonical: "https://omnitoolshub.com/tools/creator/social-aspect-ratio",
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
