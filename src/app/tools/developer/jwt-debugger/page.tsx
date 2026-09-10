"use client";

import { useState, useMemo } from "react";
import ToolHeader from "@/components/common/ToolHeader";
import ToolSEOContent from "@/components/common/ToolSEOContent";
import ToolFAQ, { FAQItem } from "@/components/common/ToolFAQ";
import AdSlot from "@/components/ads/AdSlot";
import { KeyRound, ShieldCheck, AlertCircle, CheckCircle, Clock } from "lucide-react";

const SAMPLE_JWT =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkFseGEgRGV2ZWxvcGVyIiwiYWRtaW4iOnRydWUsImlhdCI6MTY3MjUzMTE5OSwiZXhwIjoxNzk4NzY1NjAwfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";

function base64UrlDecode(str: string): string {
  try {
    let base64 = str.replace(/-/g, "+").replace(/_/g, "/");
    while (base64.length % 4) {
      base64 += "=";
    }
    return decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
  } catch {
    return "";
  }
}

export default function JwtDebuggerPage() {
  const [token, setToken] = useState(SAMPLE_JWT);

  const decoded = useMemo(() => {
    const parts = token.trim().split(".");
    if (parts.length !== 3) {
      return {
        header: null,
        payload: null,
        signature: null,
        error: "Invalid JWT format. A valid token must have 3 dot-separated parts (header.payload.signature).",
        isExpired: false,
        expDate: null,
      };
    }

    try {
      const headerStr = base64UrlDecode(parts[0]);
      const payloadStr = base64UrlDecode(parts[1]);

      const header = headerStr ? JSON.parse(headerStr) : null;
      const payload = payloadStr ? JSON.parse(payloadStr) : null;

      let isExpired = false;
      let expDate: Date | null = null;

      if (payload && payload.exp) {
        expDate = new Date(payload.exp * 1000);
        isExpired = expDate.getTime() < Date.now();
      }

      return {
        header,
        payload,
        signature: parts[2],
        error: null,
        isExpired,
        expDate,
      };
    } catch {
      return {
        header: null,
        payload: null,
        signature: parts[2],
        error: "Failed to parse JWT JSON content.",
        isExpired: false,
        expDate: null,
      };
    }
  }, [token]);

  const faqs: FAQItem[] = [
    {
      question: "Is it safe to paste real authentication tokens here?",
      answer:
        "Yes! Unlike other online JWT decoders that send your token to their servers, OmniTools runs 100% locally in your browser with client-side JavaScript. Your token and claims are never transmitted across the network.",
    },
    {
      question: "What does the 'exp' claim represent in a JWT?",
      answer:
        "The 'exp' (expiration time) claim identifies the Unix timestamp (seconds since 1970) on or after which the JWT must NOT be accepted for processing.",
    },
    {
      question: "Can I edit the JWT payload and re-sign it?",
      answer:
        "Modifying any part of the header or payload invalidates the cryptographic signature unless you possess the private secret key on your authentication server.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <ToolHeader
        title="JWT Decoder & Token Inspector"
        description="Decode, inspect, and verify JSON Web Tokens (Header, Payload Claims, Signature, Expiration) completely in your browser."
        category="developer"
        badge="100% Private (No Uploads)"
      />

      <AdSlot type="leaderboard" slotId="dev-jwt-top" />

      <div className="my-8 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm">
        <div className="mb-4">
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Encoded JWT Token
          </label>
          <textarea
            rows={4}
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="Paste eyJhbGciOi... JWT here"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-3 font-mono text-xs text-slate-900 outline-none focus:border-indigo-500"
          />
        </div>

        {decoded.error ? (
          <div className="flex items-center gap-2 rounded-xl bg-rose-50 p-3 text-xs text-rose-600">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{decoded.error}</span>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Expiry Status Badge */}
            {decoded.expDate && (
              <div
                className={`flex items-center gap-2 rounded-xl p-3 text-xs font-medium ${
                  decoded.isExpired
                    ? "bg-rose-50 text-rose-700 border border-rose-200"
                    : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                }`}
              >
                <Clock className="h-4 w-4" />
                <span>
                  {decoded.isExpired ? "Token is EXPIRED" : "Token is ACTIVE"}:{" "}
                  {decoded.expDate.toLocaleString()} ({decoded.expDate.toUTCString()})
                </span>
              </div>
            )}

            <div className="grid gap-4 md:grid-cols-2">
              {/* Header */}
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-rose-500">
                  Header: Algorithm & Token Type
                </span>
                <pre className="mt-1.5 h-44 overflow-auto rounded-xl border border-slate-200 bg-slate-950 p-3 font-mono text-xs text-rose-300">
                  <code>{JSON.stringify(decoded.header, null, 2)}</code>
                </pre>
              </div>

              {/* Payload */}
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-violet-500">
                  Payload: Data Claims
                </span>
                <pre className="mt-1.5 h-44 overflow-auto rounded-xl border border-slate-200 bg-slate-950 p-3 font-mono text-xs text-violet-300">
                  <code>{JSON.stringify(decoded.payload, null, 2)}</code>
                </pre>
              </div>
            </div>

            {/* Signature */}
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-cyan-500">
                Signature (HMAC / RSA / ECDSA)
              </span>
              <div className="mt-1.5 rounded-xl border border-slate-200 bg-slate-950 p-3 font-mono text-xs text-cyan-300 break-all">
                {decoded.signature}
              </div>
            </div>
          </div>
        )}
      </div>

      <ToolSEOContent
        toolName="JWT Token Inspector"
        overview="JSON Web Tokens are standard RFC 7519 credentials used across OAuth2 and modern web microservices. This tool unpacks base64url-encoded claims, reveals user roles, and verifies token expiration without compromising secret keys."
        steps={[
          { title: "Paste Bearer Token", desc: "Copy the JWT string from your Authorization request header or local storage." },
          { title: "Review Claims", desc: "Instantly view sub, role, audience, and custom permission claims." },
          { title: "Verify Expiry Date", desc: "Check human-readable expiration dates in both local time and UTC." },
        ]}
        features={[
          { title: "Complete Privacy Guarantee", desc: "Never sends sensitive access tokens over the web." },
          { title: "Automatic Expiry Detection", desc: "Flags expired authentication tokens with visual alerts." },
        ]}
      />

      <ToolFAQ items={faqs} toolName="JWT Debugger" />

      <AdSlot type="in-content" slotId="dev-jwt-bottom" />
    </div>
  );
}

