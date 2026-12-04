"use client";

import { useState, FormEvent } from "react";
import { Calendar, CheckCircle2, Clock, ShieldCheck, ArrowRight } from "lucide-react";

export function DemoCtaSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [practice, setPractice] = useState("");
  const [specialty, setSpecialty] = useState("Primary Care / Internal Medicine");
  const [providerCount, setProviderCount] = useState("2–10 Clinicians");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="book-demo"
      className="border-t border-slate-200 bg-gradient-to-b from-slate-50 to-clinical-50/60 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-clinical">
          <div className="grid lg:grid-cols-12">
            {/* Left Pitch & Subscription Benefits */}
            <div className="flex flex-col justify-between bg-navy-950 p-8 text-white sm:p-10 lg:col-span-5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-800 px-3 py-1 text-xs font-semibold text-tealcare-100">
                  <Calendar className="h-3.5 w-3.5 text-tealcare-400" />
                  30-Minute Personalized Walkthrough
                </span>

                <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight">
                  See OmniScribe tailored to your specialty &amp; EHR
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Lock in a 30-minute live session with a clinical implementation specialist.
                  We&apos;ll demo real ambient charting in your specialty, review billing &amp; RPM
                  automation, and outline your 14-day pilot.
                </p>

                <ul className="mt-7 space-y-3 text-sm text-slate-200">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-tealcare-400" />
                    <span>Live &lt; 90-second note generation using your template style</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-tealcare-400" />
                    <span>EHR, coding &amp; RPM revenue recovery assessment</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-tealcare-400" />
                    <span>Flexible solo, group, and enterprise subscriptions with BAA</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 rounded-2xl border border-navy-800 bg-navy-900/80 p-4 text-xs text-slate-300">
                <div className="flex items-center justify-between font-semibold text-white">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-tealcare-400" />
                    Fast Onboarding
                  </span>
                  <span className="text-tealcare-400">Go live in &lt; 48 hours</span>
                </div>
                <p className="mt-1.5">
                  Includes complimentary provider training, template setup, and HIPAA BAA.
                </p>
              </div>
            </div>

            {/* Right Walkthrough Booking Form */}
            <div className="p-8 sm:p-10 lg:col-span-7">
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-navy-950">
                    Your 30-Minute Walkthrough Is Reserved
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                    Thank you, <strong>{name}</strong>. We&apos;ve sent a calendar confirmation and
                    specialty sandbox preview to <strong>{email}</strong> for{" "}
                    <strong>{specialty}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setPractice("");
                    }}
                    className="mt-6 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-slate-50"
                  >
                    Schedule Another Walkthrough
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <h3 className="font-display text-xl font-bold text-navy-950">
                      Lock in your 30-minute walkthrough
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Zero obligation. Receive custom ROI benchmarks for your practice.
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="demo-name"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Full Name &amp; Credentials *
                      </label>
                      <input
                        id="demo-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Dr. Sarah Jenkins, MD"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-clinical-500 focus:outline-none focus:ring-2 focus:ring-clinical-500/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="demo-email"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Work Email *
                      </label>
                      <input
                        id="demo-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="s.jenkins@metroclinic.org"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-clinical-500 focus:outline-none focus:ring-2 focus:ring-clinical-500/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="demo-practice"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Practice or Organization Name
                    </label>
                    <input
                      id="demo-practice"
                      type="text"
                      value={practice}
                      onChange={(e) => setPractice(e.target.value)}
                      placeholder="Metro Multi-Specialty Medical Group"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-clinical-500 focus:outline-none focus:ring-2 focus:ring-clinical-500/20"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="demo-specialty"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Primary Specialty
                      </label>
                      <select
                        id="demo-specialty"
                        value={specialty}
                        onChange={(e) => setSpecialty(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-clinical-500 focus:outline-none focus:ring-2 focus:ring-clinical-500/20"
                      >
                        <option>Primary Care / Internal Medicine</option>
                        <option>Cardiology</option>
                        <option>Endocrinology</option>
                        <option>Orthopedics &amp; Pain Management</option>
                        <option>Psychiatry / Behavioral Health</option>
                        <option>Multi-Specialty Group</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="demo-size"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Practice Size
                      </label>
                      <select
                        id="demo-size"
                        value={providerCount}
                        onChange={(e) => setProviderCount(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-clinical-500 focus:outline-none focus:ring-2 focus:ring-clinical-500/20"
                      >
                        <option>Solo Clinician</option>
                        <option>2–10 Clinicians</option>
                        <option>11–50 Clinicians</option>
                        <option>50+ Health System</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-clinical-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-clinical-600/20 transition-all hover:bg-clinical-700"
                  >
                    Lock In My 30-Minute Demo
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <p className="flex items-center justify-center gap-1.5 pt-1 text-xs text-slate-500">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    HIPAA-protected inquiry &bull; Instant BAA available for pilot teams
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
