"use client";

import { useState } from "react";
import { SlidersHorizontal, PanelLeftClose, PanelLeft, X } from "lucide-react";
import ToolsSidebar from "@/components/layout/ToolsSidebar";

export default function ToolsLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpenDesktop, setSidebarOpenDesktop] = useState(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  return (
    <div className="relative">
      {/* Mobile Sticky Sub-bar */}
      <div className="lg:hidden mb-4 flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
          <SlidersHorizontal className="h-4 w-4 text-indigo-600" />
          <span>Browse 22 Free Tools</span>
        </div>
        <button
          onClick={() => setMobileDrawerOpen(true)}
          className="rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-700 transition"
        >
          Open Menu
        </button>
      </div>

      {/* Mobile Drawer (Overlay Modal) */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          {/* Backdrop */}
          <div
            onClick={() => setMobileDrawerOpen(false)}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
          />

          {/* Drawer Content */}
          <div className="relative flex w-full max-w-xs flex-col bg-white shadow-2xl z-10">
            <div className="flex items-center justify-between p-4 border-b border-slate-100">
              <span className="text-sm font-bold text-slate-900">Navigation</span>
              <button
                onClick={() => setMobileDrawerOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <ToolsSidebar onCloseMobile={() => setMobileDrawerOpen(false)} />
            </div>
          </div>
        </div>
      )}

      {/* Main Desktop Grid Layout */}
      <div className="flex gap-8 items-start">
        {/* Desktop Sticky Sidebar */}
        {sidebarOpenDesktop && (
          <aside className="hidden lg:block w-72 shrink-0 sticky top-20 max-h-[calc(100vh-6rem)] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="h-[calc(100vh-6rem)]">
              <ToolsSidebar />
            </div>
          </aside>
        )}

        {/* Workspace Area */}
        <div className="flex-1 min-w-0">
          {/* Desktop Toggle Sidebar Visibility Button */}
          <div className="hidden lg:flex justify-end mb-2">
            <button
              onClick={() => setSidebarOpenDesktop(!sidebarOpenDesktop)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-indigo-600 transition"
            >
              {sidebarOpenDesktop ? (
                <>
                  <PanelLeftClose className="h-3.5 w-3.5" />
                  <span>Collapse Sidebar (Full Width)</span>
                </>
              ) : (
                <>
                  <PanelLeft className="h-3.5 w-3.5" />
                  <span>Show Tools Sidebar</span>
                </>
              )}
            </button>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
}

