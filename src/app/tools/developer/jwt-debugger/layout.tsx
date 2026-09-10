import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "JWT Decoder & Token Inspector - Free & Private Online Tool",
  description: "Decode and inspect JSON Web Tokens (Header, Payload, Expiry) securely without sending data to any server.",
  keywords: ["jwt", "json web token", "decoder", "auth", "token inspector", "claims"],
  openGraph: {
    title: "JWT Decoder & Token Inspector | OmniTools",
    description: "Decode and inspect JSON Web Tokens (Header, Payload, Expiry) securely without sending data to any server.",
    url: "https://omnitoolshub.com/tools/developer/jwt-debugger",
    type: "website",
  },
  alternates: {
    canonical: "https://omnitoolshub.com/tools/developer/jwt-debugger",
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
