"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  ChevronDown,
  ChevronRight,
  BadgeDollarSign,
  Code2,
  ShieldCheck,
  Sparkles,
  X,
  SlidersHorizontal,
  Flame,
  Check,
} from "lucide-react";
import { TOOLS_REGISTRY, CATEGORIES, ToolItem } from "@/lib/tools-registry";

interface ToolsSidebarProps {
  onCloseMobile?: () => void;
}

export default function ToolsSidebar({ onCloseMobile }: ToolsSidebarProps) {
  const pathname = usePathname();
  const [filterQuery, setFilterQuery] = useState("");
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>({
    finance: true,
    developer: true,
    files: true,
    creator: true,
  });

  const toggleCategory = (catId: string) => {
    setOpenCategories((prev) => ({ ...prev, [catId]: !prev[catId] }));
  };

  // Filter tools based on search input
  const filteredTools = useMemo(() => {
    const q = filterQuery.trim().toLowerCase();
    if (!q) return TOOLS_REGISTRY;
    return TOOLS_REGISTRY.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.searchKeywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [filterQuery]);

  const getCategoryTools = (catId: string) => {
    return filteredTools.filter((t) => t.category === catId);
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
        return null;
    }
  };

  return (
    <aside className="flex flex-col h-full bg-white text-slate-800">
      {/* Header & Filter Search */}
      <div className="p-4 border-b border-slate-100">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-indigo-600" />
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Tools Explorer
            </h2>
          </div>
          <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100">
            {TOOLS_REGISTRY.length} Tools
          </span>
        </div>

        {/* Real-time search filter */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            placeholder="Filter tools..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-7 text-xs text-slate-900 outline-none transition focus:border-indigo-600 focus:bg-white"
          />
          {filterQuery && (
            <button
              onClick={() => setFilterQuery("")}
              aria-label="Clear filter"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </div>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-4 text-xs scrollbar-thin">
        {Object.values(CATEGORIES).map((cat) => {
          const tools = getCategoryTools(cat.id);
          if (tools.length === 0 && filterQuery) return null;
          const isOpen = openCategories[cat.id];

          return (
            <div key={cat.id} className="space-y-1">
              {/* Category Header (Collapsible) */}
              <button
                type="button"
                onClick={() => toggleCategory(cat.id)}
                className="flex w-full items-center justify-between px-2 py-1.5 rounded-lg text-left font-bold text-slate-900 hover:bg-slate-50 transition"
              >
                <div className="flex items-center gap-2">
                  {getCategoryIcon(cat.id)}
                  <span className="text-xs">{cat.name}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-semibold text-slate-400">
                    {tools.length}
                  </span>
                  {isOpen ? (
                    <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                  ) : (
                    <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                  )}
                </div>
              </button>

              {/* Tools list inside category */}
              {isOpen && (
                <div className="pl-2 space-y-0.5 border-l-2 border-slate-100 ml-3 mt-1">
                  {tools.map((tool) => {
                    const isActive = pathname === tool.path;
                    return (
                      <Link
                        key={tool.id}
                        href={tool.path}
                        onClick={onCloseMobile}
                        className={`group flex items-center justify-between rounded-xl px-2.5 py-1.5 text-xs transition ${
                          isActive
                            ? "bg-indigo-50 font-bold text-indigo-700 border-l-2 border-indigo-600 shadow-sm"
                            : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                        }`}
                      >
                        <span className="truncate pr-2">{tool.name}</span>

                        {/* Badges */}
                        {isActive ? (
                          <Check className="h-3.5 w-3.5 text-indigo-600 shrink-0" />
                        ) : tool.popular ? (
                          <Flame className="h-3 w-3 text-rose-500 shrink-0 opacity-75 group-hover:opacity-100" />
                        ) : null}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Footer link back to Home */}
      <div className="p-3 border-t border-slate-100 bg-slate-50/50">
        <Link
          href="/"
          onClick={onCloseMobile}
          className="block w-full text-center rounded-xl border border-slate-200 bg-white py-2 text-xs font-semibold text-slate-700 hover:border-indigo-600 hover:text-indigo-600 transition shadow-sm"
        >
          ← Return to Homepage
        </Link>
      </div>
    </aside>
  );
}

