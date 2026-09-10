"use client";

import { useState, useMemo } from "react";
import ToolHeader from "@/components/common/ToolHeader";
import ToolSEOContent from "@/components/common/ToolSEOContent";
import ToolFAQ, { FAQItem } from "@/components/common/ToolFAQ";
import AdSlot from "@/components/ads/AdSlot";
import { FileText, Copy, Check, RefreshCw } from "lucide-react";

const LOREM_WORDS = [
  "lorem", "ipsum", "dolor", "sit", "amet", "consectetur", "adipiscing", "elit", "sed", "do",
  "eiusmod", "tempor", "incididunt", "ut", "labore", "et", "dolore", "magna", "aliqua", "enim",
  "ad", "minim", "veniam", "quis", "nostrud", "exercitation", "ullamco", "laboris", "nisi", "aliquip",
  "ex", "ea", "commodo", "consequat", "duis", "aute", "irure", "in", "reprehenderit", "voluptate",
  "velit", "esse", "cillum", "fugiat", "nulla", "pariatur", "excepteur", "sint", "occaecat", "cupidatat",
  "non", "proident", "sunt", "culpa", "qui", "officia", "deserunt", "mollit", "anim", "id", "est", "laborum",
];

function generateLorem(count: number, type: "paragraphs" | "sentences" | "words", startWithLorem: boolean): string {
  if (type === "words") {
    const words: string[] = [];
    for (let i = 0; i < count; i++) {
      words.push(LOREM_WORDS[i % LOREM_WORDS.length]);
    }
    if (startWithLorem && words.length >= 5) {
      words[0] = "Lorem";
      words[1] = "ipsum";
      words[2] = "dolor";
      words[3] = "sit";
      words[4] = "amet";
    }
    return words.join(" ");
  }

  if (type === "sentences") {
    const sentences: string[] = [];
    for (let i = 0; i < count; i++) {
      const len = 8 + (i % 8);
      const sWords: string[] = [];
      for (let j = 0; j < len; j++) {
        sWords.push(LOREM_WORDS[(i * 7 + j) % LOREM_WORDS.length]);
      }
      let sentence = sWords.join(" ") + ".";
      sentence = sentence.charAt(0).toUpperCase() + sentence.slice(1);
      if (i === 0 && startWithLorem) {
        sentence = "Lorem ipsum dolor sit amet, consectetur adipiscing elit.";
      }
      sentences.push(sentence);
    }
    return sentences.join(" ");
  }

  // Paragraphs
  const paragraphs: string[] = [];
  for (let p = 0; p < count; p++) {
    const sentencesInP = 4 + (p % 3);
    const pSentences: string[] = [];
    for (let s = 0; s < sentencesInP; s++) {
      const len = 7 + ((p + s) % 6);
      const sWords: string[] = [];
      for (let w = 0; w < len; w++) {
        sWords.push(LOREM_WORDS[(p * 11 + s * 5 + w) % LOREM_WORDS.length]);
      }
      let sentence = sWords.join(" ") + ".";
      sentence = sentence.charAt(0).toUpperCase() + sentence.slice(1);
      if (p === 0 && s === 0 && startWithLorem) {
        sentence = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";
      }
      pSentences.push(sentence);
    }
    paragraphs.push(pSentences.join(" "));
  }
  return paragraphs.join("\n\n");
}

export default function LoremIpsumPage() {
  const [count, setCount] = useState<number>(3);
  const [type, setType] = useState<"paragraphs" | "sentences" | "words">("paragraphs");
  const [startWithLorem, setStartWithLorem] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);

  const text = useMemo(
    () => generateLorem(count, type, startWithLorem),
    [count, type, startWithLorem]
  );

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const faqs: FAQItem[] = [
    {
      question: "What is Lorem Ipsum?",
      answer:
        "Lorem Ipsum is placeholder dummy text used in typography and graphic design. Originating from Cicero's 45 BC philosophical treatise 'De Finibus Bonorum et Malorum', it mimics the natural distribution of English letters so reviewers focus on visual layout rather than reading words.",
    },
    {
      question: "Can I use generated text in commercial client projects?",
      answer:
        "Yes! Lorem Ipsum text is in the public domain and can be freely used in website mockups, print brochures, design wireframes, and advertising prototypes.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <ToolHeader
        title="Lorem Ipsum Dummy Text Generator"
        description="Generate standard placeholder filler text by paragraphs, sentences, or word counts for design mockups and web layouts."
        category="creator"
      />

      <AdSlot type="leaderboard" slotId="creator-lorem-top" />

      <div className="my-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        {/* Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5 mb-5">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
              <span>Count:</span>
              <input
                type="number"
                min="1"
                max="50"
                value={count}
                onChange={(e) => setCount(Math.max(1, Math.min(50, Number(e.target.value))))}
                className="w-16 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-900 outline-none focus:border-indigo-600 focus:bg-white"
              />
            </div>

            <div className="flex rounded-xl border border-slate-200 bg-slate-50 p-1">
              {(["paragraphs", "sentences", "words"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setType(t)}
                  className={`rounded-lg px-3 py-1 text-xs font-semibold capitalize transition ${
                    type === t ? "bg-indigo-600 text-white shadow-sm" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <label className="flex items-center gap-1.5 text-xs font-medium text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                checked={startWithLorem}
                onChange={(e) => setStartWithLorem(e.target.checked)}
                className="rounded text-indigo-600 focus:ring-indigo-500"
              />
              <span>Start with &quot;Lorem ipsum...&quot;</span>
            </label>
          </div>

          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-indigo-700 active:scale-95 transition"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? "Copied!" : "Copy Text"}</span>
          </button>
        </div>

        {/* Output */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 font-serif text-sm leading-relaxed text-slate-800 whitespace-pre-line select-all">
          {text}
        </div>
      </div>

      <ToolSEOContent
        toolName="Lorem Ipsum Generator"
        overview="When designing websites, mobile apps, or brochures, real copy is rarely finalized. Inserting placeholder dummy text ensures designers, clients, and developers evaluate font hierarchy and spacing without getting distracted by readable content."
        steps={[
          { title: "Choose Output Quantity", desc: "Select how many paragraphs, sentences, or individual words you need." },
          { title: "Toggle Start Words", desc: "Optionally preserve the classic 'Lorem ipsum dolor sit amet' opening sentence." },
          { title: "Copy and Paste", desc: "Click Copy Text to paste filler copy straight into Figma, Webflow, or VS Code." },
        ]}
        features={[
          { title: "Flexible Unit Scaling", desc: "Easily switch from a full 5-paragraph layout to a quick 10-word caption." },
          { title: "Authentic Distribution", desc: "Mimics natural English syllable and word lengths for balanced visual weight." },
        ]}
      />

      <ToolFAQ items={faqs} toolName="Lorem Ipsum" />

      <AdSlot type="in-content" slotId="creator-lorem-bottom" />
    </div>
  );
}

