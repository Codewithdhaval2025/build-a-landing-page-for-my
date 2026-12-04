"use client";

import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Mic,
  Play,
  ShieldCheck,
  Sparkles,
  FileCheck2,
  Activity,
} from "lucide-react";

export function HeroSection() {
  const [consentRecorded, setConsentRecorded] = useState(true);

  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-white via-clinical-50/40 to-slate-50 pt-12 pb-16 lg:pt-20 lg:pb-24">
      {/* Subtle corporate grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:28px_28px] opacity-35"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Hero Copy */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-clinical-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-navy-900 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-tealcare-500 animate-pulse" />
              <span>Unified Ambient AI Scribe, EHR, Billing &amp; RPM</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-navy-950 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              Finish Every Clinical Note{" "}
              <span className="text-clinical-600">Before Your Next Patient</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              OmniScribe listens quietly during visits, captures patient consent, and drafts
              specialty-specific clinical notes in <strong className="font-semibold text-navy-900">under 90 seconds</strong>—while
              unifying your EHR, clean billing, and remote patient monitoring.
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#book-demo"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-clinical-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-clinical-600/20 transition-all hover:bg-clinical-700 hover:-translate-y-0.5"
              >
                Schedule a 30-Min Personalized Demo
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#live-scribe"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-navy-900 shadow-sm transition-colors hover:border-clinical-500 hover:bg-clinical-50/50"
              >
                <Play className="h-4 w-4 fill-clinical-600 text-clinical-600" />
                Try 90-Second Scribe Demo
              </a>
            </div>

            {/* Trust Metrics */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6 sm:gap-6">
              <div>
                <div className="flex items-center gap-1.5 font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
                  &lt; 90s
                </div>
                <p className="mt-0.5 text-xs font-medium text-slate-500">
                  Structured note drafted
                </p>
              </div>
              <div>
                <div className="font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
                  70%
                </div>
                <p className="mt-0.5 text-xs font-medium text-slate-500">
                  Less documentation time
                </p>
              </div>
              <div>
                <div className="font-display text-2xl font-extrabold text-tealcare-600 sm:text-3xl">
                  98.4%
                </div>
                <p className="mt-0.5 text-xs font-medium text-slate-500">
                  First-pass clean claims
                </p>
              </div>
            </div>
          </div>

          {/* Right Live Workstation Preview */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-clinical sm:p-6">
              {/* Top Window Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-clinical-50 text-clinical-600">
                    <Mic className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-navy-900">
                      Ambient Clinical Session #408
                    </p>
                    <p className="text-xs text-slate-500">
                      Internal Medicine &bull; Completed in 42 seconds
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setConsentRecorded((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                    consentRecorded
                      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                      : "border-amber-200 bg-amber-50 text-amber-800"
                  }`}
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {consentRecorded ? "Patient Consent Recorded" : "Click to Log Consent"}
                </button>
              </div>

              {/* Waveform + Timer */}
              <div className="mt-4 flex items-center justify-between rounded-xl bg-navy-950 px-4 py-3 text-white">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-tealcare-500 animate-pulse" />
                  <span className="text-xs font-medium text-slate-200">
                    Ambient Audio Captured &bull; Noise Filtered
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="flex h-5 items-center gap-0.5" aria-hidden="true">
                    {[0.4, 0.9, 0.6, 1, 0.5, 0.85, 0.7, 0.95, 0.45].map((h, i) => (
                      <span
                        key={i}
                        className="wave-bar w-0.5 rounded-full bg-tealcare-400"
                        style={{
                          height: `${Math.round(h * 18)}px`,
                          animationDelay: `${i * 0.09}s`,
                        }}
                      />
                    ))}
                  </div>
                  <span className="ml-2 font-mono text-xs text-tealcare-100">
                    00:42
                  </span>
                </div>
              </div>

              {/* Surfaced Patient History + RPM Alert */}
              <div className="mt-4 rounded-xl border border-clinical-100 bg-clinical-50/70 p-3.5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-clinical-700">
                    <Sparkles className="h-3.5 w-3.5" />
                    Surfaced History &amp; RPM Telemetry
                  </span>
                  <span className="font-mono text-[11px] font-medium text-clinical-700">
                    Auto-Synced
                  </span>
                </div>
                <div className="mt-2 grid gap-2 text-xs text-slate-700 sm:grid-cols-2">
                  <div className="flex items-start gap-1.5">
                    <Activity className="mt-0.5 h-3.5 w-3.5 shrink-0 text-clinical-600" />
                    <span>RPM 7-day BP avg: 146/90 mmHg</span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-clinical-600" />
                    <span>Prior Rx: Lisinopril 10 mg QD</span>
                  </div>
                </div>
              </div>

              {/* Drafted Note Preview */}
              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-900">
                    <FileCheck2 className="h-4 w-4 text-tealcare-600" />
                    Structured SOAP Draft (Ready for Sign-Off)
                  </span>
                  <span className="rounded bg-white px-2 py-0.5 font-mono text-[11px] font-semibold text-navy-800 ring-1 ring-slate-200">
                    99214 &bull; I10
                  </span>
                </div>
                <div className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700">
                  <p>
                    <strong className="text-navy-900">Subjective:</strong> 54 y/o reports home AM BP averaging 146/90 mmHg with mild morning tension headaches. No chest pain or edema.
                  </p>
                  <p>
                    <strong className="text-navy-900">Assessment &amp; Plan:</strong> Essential hypertension (I10), suboptimally controlled. Increase Lisinopril to 20 mg daily; order BMP in 14 days; link RPM monitoring.
                  </p>
                </div>
              </div>

              {/* Bottom Bar */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  ICD-10 &amp; E/M coding verified against payer rules
                </span>
                <a
                  href="#live-scribe"
                  className="font-semibold text-clinical-600 hover:text-clinical-700 hover:underline"
                >
                  Open full simulator &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Compliance / Ecosystem Strip */}
        <div className="mt-14 border-t border-slate-200/80 pt-8">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-500">
            Designed for interoperability across modern clinical ecosystems
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
            {[
              "ONC-Certified EHR Ready",
              "HIPAA & HITECH Compliant",
              "HL7 / FHIR Bi-Directional",
              "CPT / ICD-10 Coding Engine",
              "Integrated RPM Telemetry",
            ].map((badge) => (
              <span
                key={badge}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-navy-800 shadow-sm"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
