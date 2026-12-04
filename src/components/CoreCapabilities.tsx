"use client";

import { useEffect, useState } from "react";
import {
  Mic,
  MousePointerClick,
  Stethoscope,
  Sparkles,
  Check,
  Copy,
  AlertTriangle,
  Info,
  Play,
  RotateCcw,
  History,
  Send,
} from "lucide-react";
import { CLINICAL_SCENARIOS } from "@/data/clinicalScenarios";

const PILLARS = [
  {
    icon: Mic,
    tag: "Ambient AI Scribe",
    title: "Listens, interprets, and drafts in under 90 seconds",
    description:
      "Multi-speaker ambient recognition separates clinician, patient, and family voices, stripping small talk to produce clean structured clinical notes before you walk to the next exam room.",
  },
  {
    icon: Stethoscope,
    tag: "AI Clinician & Charting",
    title: "Specialty standards & patient history surfaced automatically",
    description:
      "Applies specialty-tuned templates for Primary Care, Cardiology, Endocrinology, and 40+ disciplines while pulling prior labs, meds, and care gaps directly into view.",
  },
  {
    icon: Sparkles,
    tag: "Real-Time Clinical Decision Support",
    title: "One-click charting with live coding & safety alerts",
    description:
      "Surfaces drug-monitoring reminders, preventive care opportunities, and accurate ICD-10 / E/M documentation evidence with one-click EHR push.",
  },
];

export function CoreCapabilities() {
  const [activeId, setActiveId] = useState<string>(CLINICAL_SCENARIOS[0].id);
  const [visibleLines, setVisibleLines] = useState<number>(
    CLINICAL_SCENARIOS[0].transcript.length
  );
  const [simulating, setSimulating] = useState<boolean>(false);
  const [pushedToEhr, setPushedToEhr] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const scenario =
    CLINICAL_SCENARIOS.find((item) => item.id === activeId) ??
    CLINICAL_SCENARIOS[0];

  useEffect(() => {
    if (!simulating) return;

    if (visibleLines >= scenario.transcript.length) {
      setSimulating(false);
      return;
    }

    const timer = setTimeout(() => {
      setVisibleLines((prev) => prev + 1);
    }, 650);

    return () => clearTimeout(timer);
  }, [simulating, visibleLines, scenario.transcript.length]);

  const handleSelectScenario = (id: string) => {
    const next = CLINICAL_SCENARIOS.find((item) => item.id === id);
    setActiveId(id);
    setSimulating(false);
    setPushedToEhr(false);
    setCopied(false);
    setVisibleLines(next ? next.transcript.length : 5);
  };

  const handleReplaySimulation = () => {
    setPushedToEhr(false);
    setCopied(false);
    setVisibleLines(1);
    setSimulating(true);
  };

  const handleCopyNote = async () => {
    const formatted = [
      `${scenario.specialty} — ${scenario.visitType}`,
      `Patient: ${scenario.patientLabel}`,
      ``,
      `SUBJECTIVE:\n${scenario.soap.subjective}`,
      ``,
      `OBJECTIVE:\n${scenario.soap.objective}`,
      ``,
      `ASSESSMENT:\n${scenario.soap.assessment}`,
      ``,
      `PLAN:\n${scenario.soap.plan}`,
      ``,
      `E/M: ${scenario.billing.emCode} | ICD-10: ${scenario.billing.icdCodes.join(", ")}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const noteReady = !simulating && visibleLines >= scenario.transcript.length;

  return (
    <section id="capabilities" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-clinical-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-clinical-700">
            Core Clinical Capabilities
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
            Ambient scribing, one-click charting, and live decision support
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Built for fast-moving outpatient clinics and multi-specialty practices that refuse to choose
            between thorough documentation and face-to-face care.
          </p>
        </div>

        {/* 3 Core Capability Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.tag}
                className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50/60 p-6 transition-all hover:border-clinical-200 hover:bg-white hover:shadow-card"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-clinical-600 text-white shadow-sm">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-clinical-700">
                    {pillar.tag}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-navy-900">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {pillar.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Interactive Clinical Workstation Sandbox */}
        <div
          id="live-scribe"
          className="mt-16 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-clinical"
        >
          {/* Workstation Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-navy-950 px-5 py-4 text-white sm:px-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-tealcare-100">
                Interactive Ambient Scribe Sandbox
              </p>
              <h3 className="font-display text-lg font-bold">
                Test specialty-specific drafting &amp; real-time clinical decision support
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {CLINICAL_SCENARIOS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectScenario(item.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                    item.id === activeId
                      ? "bg-clinical-500 text-white shadow-sm"
                      : "bg-navy-800 text-slate-200 hover:bg-navy-700"
                  }`}
                >
                  {item.specialty}
                </button>
              ))}
            </div>
          </div>

          {/* Sub-toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3 sm:px-7">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="font-bold text-navy-900">{scenario.patientLabel}</span>
              <span className="text-slate-300">|</span>
              <span className="rounded-md bg-emerald-50 px-2.5 py-1 font-medium text-emerald-800">
                {scenario.consentTimestamp}
              </span>
              <span className="rounded-md bg-clinical-50 px-2.5 py-1 font-mono font-semibold text-clinical-700">
                Drafted in {scenario.draftTimeSeconds}s
              </span>
            </div>

            <button
              type="button"
              onClick={handleReplaySimulation}
              className="inline-flex items-center gap-1.5 rounded-lg border border-clinical-200 bg-clinical-50 px-3.5 py-1.5 text-xs font-semibold text-clinical-700 transition-colors hover:bg-clinical-100"
            >
              {simulating ? (
                <>
                  <RotateCcw className="h-3.5 w-3.5 animate-spin" />
                  Capturing Encounter...
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Replay Live 90s Capture
                </>
              )}
            </button>
          </div>

          {/* Main 2-Column Workspace */}
          <div className="grid lg:grid-cols-12">
            {/* Left Column: Transcript + Surfaced History + CDS */}
            <div className="space-y-5 border-b border-slate-200 bg-white p-5 sm:p-7 lg:col-span-5 lg:border-b-0 lg:border-r">
              <div>
                <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <Mic className="h-3.5 w-3.5 text-clinical-600" />
                  Ambient Conversation Stream
                </h4>
                <div className="mt-3 space-y-2.5">
                  {scenario.transcript.slice(0, visibleLines).map((line, index) => (
                    <div
                      key={`${scenario.id}-${index}`}
                      className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs leading-relaxed"
                    >
                      <div className="mb-1 flex items-center justify-between">
                        <span
                          className={`font-bold ${
                            line.speaker === "Clinician"
                              ? "text-clinical-700"
                              : "text-tealcare-600"
                          }`}
                        >
                          {line.speaker}
                        </span>
                        <span className="font-mono text-[11px] text-slate-400">
                          {line.time}
                        </span>
                      </div>
                      <p className="text-slate-700">{line.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Surfaced Patient History */}
              <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy-900">
                  <History className="h-3.5 w-3.5 text-clinical-600" />
                  Surfaced Patient History
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-xs text-slate-600">
                  {scenario.surfacedHistory.map((hist) => (
                    <li key={hist} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-clinical-500" />
                      <span>{hist}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Real-Time Clinical Decision Support */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-navy-900">
                  Real-Time Clinical Decision Support
                </h4>
                <div className="mt-2.5 space-y-2">
                  {scenario.decisionSupport.map((cds) => (
                    <div
                      key={cds.title}
                      className={`rounded-xl border p-3 text-xs ${
                        cds.level === "alert"
                          ? "border-amber-200 bg-amber-50/80 text-amber-950"
                          : "border-clinical-200 bg-clinical-50/70 text-navy-900"
                      }`}
                    >
                      <div className="flex items-center gap-1.5 font-bold">
                        {cds.level === "alert" ? (
                          <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
                        ) : (
                          <Info className="h-3.5 w-3.5 text-clinical-600" />
                        )}
                        {cds.title}
                      </div>
                      <p className="mt-1 leading-relaxed opacity-90">{cds.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Structured Specialty Note + One-Click EHR Push */}
            <div className="flex flex-col justify-between bg-slate-50/60 p-5 sm:p-7 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3.5">
                  <div>
                    <h4 className="font-display text-base font-bold text-navy-900">
                      {scenario.specialty} Standard Note &bull; {scenario.visitType}
                    </h4>
                    <p className="text-xs text-slate-500">
                      {noteReady
                        ? "Structured, specialty-formatted, and coding-validated"
                        : "Interpreting clinical dialogue..."}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopyNote}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy Note
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setPushedToEhr(true)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white transition-colors ${
                        pushedToEhr
                          ? "bg-emerald-600"
                          : "bg-clinical-600 hover:bg-clinical-700"
                      }`}
                    >
                      {pushedToEhr ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Charted to EHR
                        </>
                      ) : (
                        <>
                          <MousePointerClick className="h-3.5 w-3.5" />
                          One-Click Chart to EHR
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* SOAP Sections */}
                <div className="mt-4 space-y-3.5">
                  {(
                    [
                      ["Subjective", scenario.soap.subjective],
                      ["Objective", scenario.soap.objective],
                      ["Assessment", scenario.soap.assessment],
                      ["Plan", scenario.soap.plan],
                    ] as const
                  ).map(([sectionTitle, body]) => (
                    <div
                      key={sectionTitle}
                      className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                    >
                      <h5 className="font-mono text-xs font-bold uppercase tracking-wider text-clinical-700">
                        {sectionTitle}
                      </h5>
                      <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-slate-700">
                        {noteReady ? body : "Synthesizing clinical entities..."}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Billing & Revenue Footer Strip */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-navy-900">
                    E/M Level: <span className="font-mono text-clinical-700">{scenario.billing.emCode}</span>
                  </span>
                  <span className="text-slate-300">&bull;</span>
                  <span className="font-medium text-slate-600">
                    ICD-10:{" "}
                    <span className="font-mono text-navy-900">
                      {scenario.billing.icdCodes.join(", ")}
                    </span>
                  </span>
                  {scenario.billing.rpmLinked && (
                    <>
                      <span className="text-slate-300">&bull;</span>
                      <span className="rounded bg-tealcare-50 px-2 py-0.5 font-semibold text-tealcare-600">
                        {scenario.billing.rpmLinked}
                      </span>
                    </>
                  )}
                </div>
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                  <Send className="h-3.5 w-3.5" />
                  {scenario.billing.denialRisk}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
