"use client";

import { useState } from "react";
import ToolHeader from "@/components/common/ToolHeader";
import ToolSEOContent from "@/components/common/ToolSEOContent";
import ToolFAQ, { FAQItem } from "@/components/common/ToolFAQ";
import AdSlot from "@/components/ads/AdSlot";
import { Check, Copy, Code2, Sparkles, RefreshCw } from "lucide-react";

const SAMPLE_JSON = `{
  "id": 101,
  "title": "Build a Tools Website",
  "published": true,
  "author": {
    "name": "Jane Doe",
    "email": "jane@example.com",
    "verified": true
  },
  "tags": ["web", "tools", "adsense"],
  "stats": {
    "views": 25000,
    "likes": 1200
  }
}`;

function generateTypeScript(jsonString: string, rootName: string = "RootObject"): string {
  try {
    const parsed = JSON.parse(jsonString);
    const interfaces: string[] = [];

    function capitalize(str: string): string {
      return str.charAt(0).toUpperCase() + str.slice(1);
    }

    function getType(val: unknown, keyName: string): string {
      if (val === null) return "null | any";
      if (Array.isArray(val)) {
        if (val.length === 0) return "any[]";
        const firstType = getType(val[0], keyName);
        return `${firstType}[]`;
      }
      if (typeof val === "object") {
        const interfaceName = capitalize(keyName);
        parseObject(val as Record<string, unknown>, interfaceName);
        return interfaceName;
      }
      return typeof val;
    }

    function parseObject(obj: Record<string, unknown>, name: string) {
      const lines: string[] = [];
      lines.push(`export interface ${name} {`);

      for (const [key, value] of Object.entries(obj)) {
        const type = getType(value, key);
        lines.push(`  ${key}: ${type};`);
      }

      lines.push("}");
      interfaces.unshift(lines.join("\n"));
    }

    if (Array.isArray(parsed)) {
      if (parsed.length > 0 && typeof parsed[0] === "object" && parsed[0] !== null) {
        parseObject(parsed[0] as Record<string, unknown>, rootName);
        return `${interfaces.join("\n\n")}\n\nexport type ${rootName}List = ${rootName}[];`;
      }
      return `export type ${rootName} = ${getType(parsed, "Item")};`;
    }

    if (typeof parsed === "object" && parsed !== null) {
      parseObject(parsed as Record<string, unknown>, rootName);
      return interfaces.join("\n\n");
    }

    return `export type ${rootName} = ${typeof parsed};`;
  } catch (err: unknown) {
    if (err instanceof Error) {
      return `// JSON Syntax Error: ${err.message}`;
    }
    return "// Invalid JSON input";
  }
}

export default function JsonToTypescriptPage() {
  const [inputJson, setInputJson] = useState(SAMPLE_JSON);
  const [rootName, setRootName] = useState("ApiResponse");
  const [copied, setCopied] = useState(false);

  const outputTs = generateTypeScript(inputJson, rootName);

  const handleCopy = () => {
    navigator.clipboard.writeText(outputTs);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLoadSample = () => {
    setInputJson(SAMPLE_JSON);
  };

  const faqs: FAQItem[] = [
    {
      question: "Is my JSON payload sent to a remote server?",
      answer:
        "No. 100% of the JSON parsing and TypeScript interface generation happens locally inside your browser's JavaScript engine. It is safe to paste private, proprietary, or staging API payloads.",
    },
    {
      question: "Does it support nested objects and arrays?",
      answer:
        "Yes, our generator recursively extracts nested objects into dedicated PascalCase TypeScript interfaces and types arrays with their correct element type.",
    },
    {
      question: "Can I customize the root interface name?",
      answer:
        "Yes, you can edit the Root Interface Name field at any time to instantly match your codebase's naming convention (e.g., UserProfile, OrderResponse).",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <ToolHeader
        title="JSON to TypeScript Interface Converter"
        description="Convert JSON objects or API response bodies into strongly typed, clean TypeScript interfaces instantly in your browser."
        category="developer"
      />

      <AdSlot type="leaderboard" slotId="dev-jsontots-top" />

      <div className="my-8 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm">
        {/* Controls Bar */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold text-slate-700">
              Root Name:
            </label>
            <input
              type="text"
              value={rootName}
              onChange={(e) => setRootName(e.target.value || "RootObject")}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-mono font-medium outline-none focus:border-indigo-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleLoadSample}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50"
            >
              <RefreshCw className="h-3 w-3" />
              <span>Load Sample</span>
            </button>
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1 text-xs font-semibold text-white shadow-sm hover:bg-indigo-700 active:scale-95"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? "Copied Types!" : "Copy TypeScript"}</span>
            </button>
          </div>
        </div>

        {/* Code Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* JSON Input */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700">
                JSON Input
              </span>
              <span className="text-[11px] text-slate-400">Paste raw JSON</span>
            </div>
            <textarea
              rows={16}
              value={inputJson}
              onChange={(e) => setInputJson(e.target.value)}
              placeholder="Paste JSON here..."
              className="w-full rounded-2xl border border-slate-200 bg-slate-900 p-4 font-mono text-xs text-slate-100 outline-none focus:border-indigo-500"
            />
          </div>

          {/* TypeScript Output */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700">
                Generated TypeScript
              </span>
              <span className="text-[11px] text-indigo-500 font-medium">Type-Safe</span>
            </div>
            <pre className="h-[285px] overflow-auto rounded-2xl border border-slate-200 bg-slate-950 p-4 font-mono text-xs text-emerald-400">
              <code>{outputTs}</code>
            </pre>
          </div>
        </div>
      </div>

      <ToolSEOContent
        toolName="JSON to TypeScript Converter"
        overview="When integrating third-party REST APIs or GraphQL endpoints, manual TypeScript typing is tedious and error-prone. This utility recursively parses any valid JSON structure and outputs type definitions ready to copy-paste into your Next.js, React, Node.js, or Express codebase."
        steps={[
          { title: "Paste JSON", desc: "Copy any JSON payload from Chrome DevTools, Postman, or API docs and paste it into the editor." },
          { title: "Adjust Root Name", desc: "Change the RootObject name to reflect your interface (e.g. User, InvoiceResponse)." },
          { title: "Copy Type Definitions", desc: "Click Copy TypeScript to immediately place the exported interfaces into your clipboard." },
        ]}
        features={[
          { title: "Recursive Object Extraction", desc: "Breaks deeply nested JSON objects into clean, reusable modular interfaces." },
          { title: "Zero Server Latency", desc: "Instant parsing without network roundtrips or privacy leakage." },
        ]}
      />

      <ToolFAQ items={faqs} toolName="JSON to TypeScript" />

      <AdSlot type="in-content" slotId="dev-jsontots-bottom" />
    </div>
  );
}

