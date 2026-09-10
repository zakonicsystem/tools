"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  Wrench,
  ChevronDown,
  X,
  BadgeDollarSign,
  Code2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { TOOLS_REGISTRY, CATEGORIES } from "@/lib/tools-registry";
import { SITE_NAME } from "@/lib/site-config";

export default function Navbar() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [categoryMenuOpen, setCategoryMenuOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const searchResults = searchQuery.trim()
    ? TOOLS_REGISTRY.filter((t) => {
        const q = searchQuery.toLowerCase();
        return (
          t.name.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.searchKeywords.some((k) => k.toLowerCase().includes(q))
        );
      }).slice(0, 6)
    : [];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setSearchOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelectTool = (path: string) => {
    setSearchOpen(false);
    setSearchQuery("");
    router.push(path);
  };

  const getCategoryIcon = (catId: string) => {
    switch (catId) {
      case "finance":
        return <BadgeDollarSign className="w-4 h-4 text-emerald-600" />;
      case "developer":
        return <Code2 className="w-4 h-4 text-indigo-600" />;
      case "files":
        return <ShieldCheck className="w-4 h-4 text-amber-600" />;
      case "creator":
        return <Sparkles className="w-4 h-4 text-rose-600" />;
      default:
        return <Wrench className="w-4 h-4" />;
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-sm shadow-indigo-600/20 transition group-hover:scale-105">
              <Wrench className="h-4 w-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-bold tracking-tight text-slate-900 leading-none">
                {SITE_NAME}
              </span>
              <span className="text-[10px] text-slate-400 font-medium tracking-wide">
                Fast & Private Free Utilities
              </span>
            </div>
          </Link>

          {/* Categories dropdown */}
          <div className="relative hidden md:block">
            <button
              onClick={() => setCategoryMenuOpen(!categoryMenuOpen)}
              onBlur={() => setTimeout(() => setCategoryMenuOpen(false), 200)}
              className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition"
            >
              <span>Categories</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {categoryMenuOpen && (
              <div className="absolute left-0 top-full mt-2 w-72 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl z-50">
                {Object.values(CATEGORIES).map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/#${cat.id}`}
                    className="flex items-start gap-3 rounded-xl p-2.5 hover:bg-slate-50 transition"
                  >
                    <div className="mt-0.5">{getCategoryIcon(cat.id)}</div>
                    <div>
                      <div className="text-xs font-bold text-slate-900">
                        {cat.name}
                      </div>
                      <div className="text-[11px] text-slate-500 line-clamp-1">
                        {cat.description}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Global Search Box */}
        <div ref={searchRef} className="relative flex-1 max-w-md mx-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search 20+ free tools (percentage, password, pdf)..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchOpen(true);
              }}
              onFocus={() => setSearchOpen(true)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-8 text-xs text-slate-900 outline-none transition focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600/10"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                aria-label="Clear search input"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Search Dropdown */}
          {searchOpen && searchQuery.trim() && (
            <div className="absolute left-0 top-full mt-2 w-full rounded-2xl border border-slate-200 bg-white p-2 shadow-xl z-50">
              {searchResults.length > 0 ? (
                <div className="space-y-1">
                  {searchResults.map((tool) => (
                    <button
                      key={tool.id}
                      onClick={() => handleSelectTool(tool.path)}
                      className="flex w-full items-center justify-between rounded-xl p-2.5 text-left text-xs transition hover:bg-slate-50"
                    >
                      <div className="flex items-center gap-2.5">
                        {getCategoryIcon(tool.category)}
                        <div>
                          <div className="font-bold text-slate-900">
                            {tool.name}
                          </div>
                          <div className="text-[11px] text-slate-500 line-clamp-1">
                            {tool.description}
                          </div>
                        </div>
                      </div>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 px-2 py-0.5 rounded-full bg-slate-100">
                        {tool.category}
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="p-4 text-center text-xs text-slate-500">
                  No tools found matching &quot;{searchQuery}&quot;
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right side navigation */}
        <div className="flex items-center gap-3">
          <Link
            href="/privacy-policy"
            className="hidden sm:inline-flex text-xs font-semibold text-slate-600 hover:text-indigo-600 transition"
          >
            Privacy
          </Link>
          <Link
            href="/terms"
            className="hidden sm:inline-flex text-xs font-semibold text-slate-600 hover:text-indigo-600 transition"
          >
            Terms
          </Link>
          <Link
            href="/contact"
            className="rounded-xl bg-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-indigo-700"
          >
            Contact
          </Link>
        </div>
      </div>
    </header>
  );
}
