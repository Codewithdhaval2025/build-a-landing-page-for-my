import { ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy-900 text-white">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M3 12h3.5l2.5-6.5 4 13 3-8.5 2 2H21"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="font-display text-lg font-extrabold text-navy-900">
                Omni<span className="text-clinical-600">Scribe</span>
              </span>
            </div>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-slate-500">
              Ambient AI Medical Scribe, specialty charting, and unified EHR, billing &amp; RPM
              platform built for modern healthcare teams.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#capabilities" className="hover:text-navy-900">
              Capabilities
            </a>
            <a href="#live-scribe" className="hover:text-navy-900">
              Live Scribe
            </a>
            <a href="#efficiency-revenue" className="hover:text-navy-900">
              EHR &amp; Revenue
            </a>
            <a href="#workflow-security" className="hover:text-navy-900">
              Security
            </a>
            <a href="#book-demo" className="font-semibold text-clinical-600 hover:text-clinical-700">
              Book Demo
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>&copy; 2026 OmniScribe Health Systems. All rights reserved.</p>
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-600">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            HIPAA &bull; HITECH &bull; SOC 2 Type II Cloud Platform
          </span>
        </div>
      </div>
    </footer>
  );
}
