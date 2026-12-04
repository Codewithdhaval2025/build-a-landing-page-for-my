import {
  Cloud,
  FileSignature,
  Lock,
  Mic,
  Server,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Automated Patient Consent & Ambient Capture",
    description:
      "At visit start, OmniScribe captures verbal or digital patient consent with an immutable timestamp and listens quietly on desktop, tablet, or mobile.",
  },
  {
    step: "02",
    title: "Specialty Drafting & History Surfacing (< 90s)",
    description:
      "Before you reach your next exam room, the AI drafts a specialty-calibrated note while surfacing relevant medications, labs, and RPM trends.",
  },
  {
    step: "03",
    title: "Sign, Sync & Submit Clean Claims",
    description:
      "Review highlighted edits, verify real-time clinical decision alerts and ICD-10 codes, and push directly into your EHR and billing pipeline.",
  },
];

const SECURITY_CONTROLS = [
  {
    icon: ShieldCheck,
    title: "HIPAA & HITECH Compliant",
    detail: "Signed Business Associate Agreement (BAA) executed for every practice.",
  },
  {
    icon: Cloud,
    title: "Cloud-Based Architecture",
    detail: "Zero local servers or IT maintenance; 99.99% uptime across US-resident regions.",
  },
  {
    icon: FileSignature,
    title: "Patient Consent Recording",
    detail: "Auditable verbal & electronic patient consent logs attached to every encounter.",
  },
  {
    icon: Lock,
    title: "Zero PHI Model Training",
    detail: "AES-256 at rest, TLS 1.3 in transit, and immediate audio purge after sign-off.",
  },
];

export function WorkflowSecuritySection() {
  return (
    <section id="workflow-security" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Workflow Section */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-clinical-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-clinical-700">
            Clinical Workflow &amp; Enterprise Security
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
            From patient consent to signed chart in three effortless steps
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Engineered on secure cloud architecture so clinics deploy in hours—not months—without compromising compliance.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {WORKFLOW_STEPS.map((item) => (
            <div
              key={item.step}
              className="relative rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 font-mono text-sm font-bold text-white">
                {item.step}
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-navy-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* High-Trust Corporate Security Panel */}
        <div className="mt-14 overflow-hidden rounded-3xl bg-navy-950 text-white shadow-clinical">
          <div className="grid items-center gap-10 p-7 sm:p-10 lg:grid-cols-12 lg:p-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-navy-700 bg-navy-900 px-3 py-1 text-xs font-semibold text-tealcare-100">
                <Server className="h-3.5 w-3.5 text-tealcare-400" />
                Cloud-Native Healthcare Security
              </div>
              <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                Enterprise privacy built for regulated clinical environments
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Every ambient stream runs inside isolated, HIPAA-attested cloud infrastructure with
                automatic patient consent tracking and strict role-based audit trails.
              </p>

              <ul className="mt-6 space-y-2.5 text-sm text-slate-200">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-tealcare-400" />
                  SOC 2 Type II &amp; ONC interoperability standards
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-tealcare-400" />
                  SAML 2.0 SSO &amp; MFA ready for multi-site health systems
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-tealcare-400" />
                  <span className="inline-flex items-center gap-1.5">
                    <Mic className="h-3.5 w-3.5 text-tealcare-400" />
                    Configurable audio auto-purge policies
                  </span>
                </li>
              </ul>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {SECURITY_CONTROLS.map((ctrl) => {
                const Icon = ctrl.icon;
                return (
                  <div
                    key={ctrl.title}
                    className="rounded-2xl border border-navy-800 bg-navy-900/80 p-5"
                  >
                    <Icon className="h-6 w-6 text-tealcare-400" />
                    <h4 className="mt-3 font-display text-base font-bold text-white">
                      {ctrl.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {ctrl.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
