"use client";

import { useState } from "react";
import {
  Activity,
  BadgeDollarSign,
  Database,
  TrendingDown,
  Clock,
  CheckCircle2,
} from "lucide-react";

const UNIFIED_MODULES = [
  {
    icon: Database,
    title: "Unified EHR Charting",
    metric: "1-Click Sync",
    description:
      "Structured HPI, ROS, physical exam, and orders flow directly into discrete EHR fields—eliminating copy-paste errors and late-night chart backlog.",
  },
  {
    icon: BadgeDollarSign,
    title: "Clean Revenue & Coding",
    metric: "-42% Claim Denials",
    description:
      "Automated ICD-10 specificity, medical necessity checks, and E/M leveling capture defensible reimbursement on every visit before claim submission.",
  },
  {
    icon: Activity,
    title: "Remote Patient Monitoring (RPM)",
    metric: "Continuous Telemetry",
    description:
      "Connected blood pressure cuffs, glucometers, and CGMs stream trends right into the ambient note—supporting CPT 99453/99457 reimbursement seamlessly.",
  },
];

export function UnifiedRevenueSection() {
  const [providers, setProviders] = useState(5);
  const [visitsPerDay, setVisitsPerDay] = useState(22);

  // Conservative clinical benchmarks
  const hoursSavedPerWeek = Math.round(providers * visitsPerDay * 5 * 0.085); // ~5 mins saved/visit
  const annualDenialRecovery = Math.round(providers * 18400);

  return (
    <section
      id="efficiency-revenue"
      className="border-y border-slate-200 bg-slate-50 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Side: Narrative + 3 Unified Pillars */}
          <div className="lg:col-span-7">
            <span className="inline-block rounded-full bg-tealcare-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-tealcare-600">
              Efficiency &amp; Revenue Integrity
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
              Unify EHR, billing, and RPM to cut denials and charting time
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Standalone scribes only fix half the problem. OmniScribe connects ambient clinical notes
              directly to coding validation, revenue cycle workflows, and remote patient monitoring
              so your practice captures every earned dollar without administrative drag.
            </p>

            <div className="mt-8 space-y-4">
              {UNIFIED_MODULES.map((mod) => {
                const Icon = mod.icon;
                return (
                  <div
                    key={mod.title}
                    className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-card"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-lg font-bold text-navy-900">
                          {mod.title}
                        </h3>
                        <span className="rounded-full bg-clinical-50 px-3 py-0.5 text-xs font-bold text-clinical-700">
                          {mod.metric}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {mod.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Side: Interactive Efficiency & Revenue Calculator */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-clinical sm:p-7">
              <div className="border-b border-slate-100 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-clinical-600">
                  Practice ROI Estimator
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-navy-950">
                  Calculate time &amp; revenue impact
                </h3>
              </div>

              <div className="mt-5 space-y-5">
                <div>
                  <div className="flex justify-between text-sm">
                    <label htmlFor="providers-slider" className="font-medium text-slate-700">
                      Clinicians in your practice
                    </label>
                    <span className="font-bold text-navy-900">{providers} providers</span>
                  </div>
                  <input
                    id="providers-slider"
                    type="range"
                    min={1}
                    max={40}
                    value={providers}
                    onChange={(e) => setProviders(Number(e.target.value))}
                    className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-clinical-600"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-sm">
                    <label htmlFor="visits-slider" className="font-medium text-slate-700">
                      Average patient visits / day
                    </label>
                    <span className="font-bold text-navy-900">{visitsPerDay} visits</span>
                  </div>
                  <input
                    id="visits-slider"
                    type="range"
                    min={10}
                    max={35}
                    value={visitsPerDay}
                    onChange={(e) => setVisitsPerDay(Number(e.target.value))}
                    className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-clinical-600"
                  />
                </div>
              </div>

              <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
                <div className="rounded-xl bg-navy-950 p-4 text-white">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-slate-300">
                    <Clock className="h-3.5 w-3.5 text-tealcare-400" />
                    Charting Saved / Wk
                  </div>
                  <p className="mt-1.5 font-display text-2xl font-extrabold">
                    {hoursSavedPerWeek} hrs
                  </p>
                </div>

                <div className="rounded-xl bg-clinical-600 p-4 text-white">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-clinical-100">
                    <TrendingDown className="h-3.5 w-3.5" />
                    Est. Annual Gain
                  </div>
                  <p className="mt-1.5 font-display text-2xl font-extrabold">
                    ${annualDenialRecovery.toLocaleString()}
                  </p>
                </div>
              </div>

              <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  Includes automated CPT / ICD-10 coding &amp; modifier validation
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  Captures billable RPM review minutes automatically
                </li>
              </ul>

              <a
                href="#book-demo"
                className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
              >
                Get Custom Practice ROI Walkthrough
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
