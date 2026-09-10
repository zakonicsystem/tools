import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { SITE_NAME, SITE_URL, SITE_DESCRIPTION } from "@/lib/site-config";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_NAME} - Free, Fast & Private In-Browser Online Tools`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    `${SITE_NAME} is a suite of free, high-speed, and privacy-focused online tools. Calculate percentages, tips, compound interest, format JSON, test regex, merge PDFs, generate passwords, and compress images 100% in your browser.`,
  keywords: [
    "online tools",
    "percentage calculator",
    "tip calculator",
    "password generator",
    "compound interest calculator",
    "mortgage payoff calculator",
    "json to typescript",
    "regex tester",
    "client-side pdf merge",
    "image compressor",
    "qr code generator",
    "private browser utilities",
  ],
  authors: [{ name: `${SITE_NAME} Team` }],
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: `${SITE_NAME} - Fast, Free & In-Browser Utilities`,
    description: SITE_DESCRIPTION,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

  return (
    <html lang="en" className={`${poppins.variable} font-sans h-full scroll-smooth`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebSite", name: SITE_NAME, url: SITE_URL, description: SITE_DESCRIPTION, potentialAction: { "@type": "SearchAction", target: `${SITE_URL}/?q={search_term_string}`, "query-input": "required name=search_term_string" } }) }} />
        {adsenseClient && (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`}
            crossOrigin="anonymous"
            strategy="lazyOnload"
          />
        )}
      </head>
      <body className="flex min-h-screen flex-col bg-slate-50/50 text-slate-900 selection:bg-indigo-600 selection:text-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
