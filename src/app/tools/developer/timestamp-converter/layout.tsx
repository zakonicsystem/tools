import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Unix Epoch Timestamp Converter - Free & Private Online Tool",
  description: "Convert Unix seconds or milliseconds to human-readable dates and vice versa with a live clock.",
  keywords: ["timestamp", "unix", "epoch", "date", "converter", "time", "clock"],
  openGraph: {
    title: "Unix Epoch Timestamp Converter | OmniTools",
    description: "Convert Unix seconds or milliseconds to human-readable dates and vice versa with a live clock.",
    url: "https://omnitoolshub.com/tools/developer/timestamp-converter",
    type: "website",
  },
  alternates: {
    canonical: "https://omnitoolshub.com/tools/developer/timestamp-converter",
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
