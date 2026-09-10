import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Private Image Compressor & Converter - Free & Private Online Tool",
  description: "Compress and convert PNG, JPEG, and WebP images directly in your browser. Fast, free, and zero uploads.",
  keywords: ["image compressor", "webp converter", "png compress", "jpeg optimizer", "reduce file size"],
  openGraph: {
    title: "Private Image Compressor & Converter | OmniTools",
    description: "Compress and convert PNG, JPEG, and WebP images directly in your browser. Fast, free, and zero uploads.",
    url: "https://omnitoolshub.com/tools/files/image-compressor",
    type: "website",
  },
  alternates: {
    canonical: "https://omnitoolshub.com/tools/files/image-compressor",
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
