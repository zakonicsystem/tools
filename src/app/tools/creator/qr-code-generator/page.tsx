"use client";

import { useState, useEffect, useRef } from "react";
import ToolHeader from "@/components/common/ToolHeader";
import ToolSEOContent from "@/components/common/ToolSEOContent";
import ToolFAQ, { FAQItem } from "@/components/common/ToolFAQ";
import AdSlot from "@/components/ads/AdSlot";
import QRCode from "qrcode";
import confetti from "canvas-confetti";
import { QrCode, Download, Link as LinkIcon, Wifi, Mail, FileText, Check } from "lucide-react";

export default function QrCodeGeneratorPage() {
  const [activeTab, setActiveTab] = useState<"url" | "text" | "wifi">("url");
  const [urlInput, setUrlInput] = useState("https://omnitoolshub.com");
  const [textInput, setTextInput] = useState("Welcome to OmniTools!");
  const [wifiSsid, setWifiSsid] = useState("MyHomeWiFi");
  const [wifiPass, setWifiPass] = useState("secretpassword");
  const [darkColor, setDarkColor] = useState("#000000");
  const [lightColor, setLightColor] = useState("#ffffff");
  const [qrDataUrl, setQrDataUrl] = useState<string>("");

  const payload = (() => {
    if (activeTab === "url") return urlInput;
    if (activeTab === "wifi") return `WIFI:T:WPA;S:${wifiSsid};P:${wifiPass};;`;
    return textInput;
  })();

  useEffect(() => {
    if (!payload.trim()) return;

    QRCode.toDataURL(payload, {
      width: 400,
      margin: 2,
      color: {
        dark: darkColor,
        light: lightColor,
      },
    })
      .then((url) => setQrDataUrl(url))
      .catch((err) => console.error(err));
  }, [payload, darkColor, lightColor]);

  const handleDownload = () => {
    if (!qrDataUrl) return;
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 } });
    const a = document.createElement("a");
    a.href = qrDataUrl;
    a.download = "custom-qrcode.png";
    a.click();
  };

  const faqs: FAQItem[] = [
    {
      question: "Do generated QR codes ever expire?",
      answer:
        "No. These are static QR codes that encode your URL, text, or WiFi credentials directly into the 2D matrix pattern. They never expire and do not route through any intermediary redirect server.",
    },
    {
      question: "Can I use these QR codes for commercial printing?",
      answer:
        "Yes! The generated images are high-resolution 400x400 PNGs suitable for menus, business cards, product packaging, and posters.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <ToolHeader
        title="Custom QR Code Generator"
        description="Create high-resolution, static QR codes for links, WiFi networks, and text with custom colors and zero expiration dates."
        category="creator"
      />

      <AdSlot type="leaderboard" slotId="creator-qr-top" />

      <div className="my-8 grid gap-8 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm lg:grid-cols-12">
        {/* Controls */}
        <div className="space-y-5 lg:col-span-7">
          <div className="flex gap-2 border-b border-slate-200 pb-3">
            <button
              onClick={() => setActiveTab("url")}
              className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                activeTab === "url"
                  ? "bg-indigo-600 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <LinkIcon className="h-3.5 w-3.5" />
              <span>Website URL</span>
            </button>
            <button
              onClick={() => setActiveTab("wifi")}
              className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                activeTab === "wifi"
                  ? "bg-indigo-600 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Wifi className="h-3.5 w-3.5" />
              <span>WiFi Network</span>
            </button>
            <button
              onClick={() => setActiveTab("text")}
              className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                activeTab === "text"
                  ? "bg-indigo-600 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Plain Text</span>
            </button>
          </div>

          {/* Tab Inputs */}
          {activeTab === "url" && (
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Destination URL
              </label>
              <input
                type="url"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="https://yourwebsite.com"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-2.5 text-xs text-slate-900 outline-none focus:border-indigo-500"
              />
            </div>
          )}

          {activeTab === "wifi" && (
            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Network SSID (WiFi Name)
                </label>
                <input
                  type="text"
                  value={wifiSsid}
                  onChange={(e) => setWifiSsid(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-2.5 text-xs text-slate-900 outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Password
                </label>
                <input
                  type="text"
                  value={wifiPass}
                  onChange={(e) => setWifiPass(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-2.5 text-xs text-slate-900 outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          )}

          {activeTab === "text" && (
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Text Message
              </label>
              <textarea
                rows={3}
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-2.5 text-xs text-slate-900 outline-none focus:border-indigo-500"
              />
            </div>
          )}

          {/* Color Settings */}
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Pattern Color
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={darkColor}
                  onChange={(e) => setDarkColor(e.target.value)}
                  className="h-8 w-12 cursor-pointer rounded-lg border-0 bg-transparent"
                />
                <span className="font-mono text-xs text-slate-500">{darkColor}</span>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Background Color
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={lightColor}
                  onChange={(e) => setLightColor(e.target.value)}
                  className="h-8 w-12 cursor-pointer rounded-lg border-0 bg-transparent"
                />
                <span className="font-mono text-xs text-slate-500">{lightColor}</span>
              </div>
            </div>
          </div>
        </div>

        {/* QR Preview & Download */}
        <div className="flex flex-col items-center justify-center rounded-2xl bg-slate-50 p-6 lg:col-span-5">
          {qrDataUrl ? (
            <div className="space-y-5 text-center">
              <div className="inline-block rounded-2xl bg-white p-4 shadow-md border border-slate-200/80">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={qrDataUrl}
                  alt="Custom Generated QR Code"
                  className="h-56 w-56 rounded-lg object-contain"
                />
              </div>

              <div>
                <button
                  onClick={handleDownload}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-xs font-bold text-white shadow hover:bg-indigo-700 active:scale-95 transition"
                >
                  <Download className="h-4 w-4" />
                  <span>Download High-Res PNG</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="text-xs text-slate-400">Generating code...</div>
          )}
        </div>
      </div>

      <ToolSEOContent
        toolName="Custom QR Code Generator"
        overview="QR (Quick Response) codes bridge physical print with digital online experiences. Whether linking restaurant menus or offering guest WiFi access, generate permanent, scannable codes in seconds."
        steps={[
          { title: "Select Content Type", desc: "Choose whether you want to encode a website link, WiFi access point, or custom text." },
          { title: "Customize Appearance", desc: "Adjust pattern colors to match your brand styling." },
          { title: "Download Free", desc: "Save as a crisp PNG file ready for flyers, packaging, or digital screens." },
        ]}
        features={[
          { title: "Permanent Static Codes", desc: "Encoded directly without middlemen — will never expire or break." },
          { title: "One-Touch WiFi Connect", desc: "Allows guests to join your WiFi network by scanning the code without typing long passwords." },
        ]}
      />

      <ToolFAQ items={faqs} toolName="QR Codes" />

      <AdSlot type="in-content" slotId="creator-qr-bottom" />
    </div>
  );
}

