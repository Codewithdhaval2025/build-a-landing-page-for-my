"use client";

import { useState } from "react";
import { Menu, X, ShieldCheck, ArrowRight } from "lucide-react";

const NAV_ITEMS = [
  { label: "Capabilities", href: "#capabilities" },
  { label: "Live Scribe", href: "#live-scribe" },
  { label: "EHR & Revenue", href: "#efficiency-revenue" },
  { label: "Security & Workflow", href: "#workflow-security" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-white shadow-sm transition-colors group-hover:bg-clinical-600">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 12h3.5l2.5-6.5 4 13 3-8.5 2 2H21"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <div className="leading-tight">
            <span className="font-display text-lg font-extrabold tracking-tight text-navy-900">
              Omni<span className="text-clinical-600">Scribe</span>
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              AI Clinical Platform
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-navy-900"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
            HIPAA Ready
          </span>
          <a
            href="#book-demo"
            className="inline-flex items-center gap-1.5 rounded-lg bg-clinical-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-clinical-700 hover:shadow"
          >
            Book Personalized Demo
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 md:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-2 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#book-demo"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-lg bg-clinical-600 px-4 py-2.5 text-sm font-semibold text-white"
            >
              Book Personalized Demo
              <ArrowRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
