import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client-Side PDF Merger - Free & Private Online Tool",
  description: "Merge multiple PDF documents into a single file completely offline in your browser using WebAssembly.",
  keywords: ["pdf merge", "combine pdf", "join pdf", "private pdf", "no upload"],
  openGraph: {
    title: "Client-Side PDF Merger | OmniTools",
    description: "Merge multiple PDF documents into a single file completely offline in your browser using WebAssembly.",
    url: "https://omnitoolshub.com/tools/files/pdf-merger",
    type: "website",
  },
  alternates: {
    canonical: "https://omnitoolshub.com/tools/files/pdf-merger",
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
