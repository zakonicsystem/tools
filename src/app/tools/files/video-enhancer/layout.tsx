import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Video Enhancer - Free & Private Online Tool",
  description: "Adjust video brightness, contrast, and color with a live preview. Enhance and export videos privately in your browser.",
  alternates: { canonical: `${SITE_URL}/tools/files/video-enhancer` },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
