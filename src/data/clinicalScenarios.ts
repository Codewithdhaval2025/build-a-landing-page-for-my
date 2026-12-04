export interface TranscriptLine {
  speaker: "Clinician" | "Patient";
  time: string;
  text: string;
}

export interface ClinicalScenario {
  id: string;
  specialty: string;
  visitType: string;
  patientLabel: string;
  draftTimeSeconds: number;
  consentTimestamp: string;
  surfacedHistory: string[];
  decisionSupport: {
    level: "alert" | "info";
    title: string;
    detail: string;
  }[];
  transcript: TranscriptLine[];
  soap: {
    subjective: string;
    objective: string;
    assessment: string;
    plan: string;
  };
  billing: {
    emCode: string;
    icdCodes: string[];
    denialRisk: string;
    rpmLinked?: string;
  };
}

export const CLINICAL_SCENARIOS: ClinicalScenario[] = [
  {
    id: "primary",
    specialty: "Primary Care",
    visitType: "Hypertension & Preventive Follow-Up",
    patientLabel: "M. Alvarez • 54 y/o • Established Visit",
    draftTimeSeconds: 42,
    consentTimestamp: "Verbal consent logged • 09:14:02 AM",
    surfacedHistory: [
      "Lisinopril 10 mg daily started 6 mos ago (last A1c: 5.8%)",
      "Home BP cuff synced via RPM: 7-day avg 146/90 mmHg",
      "Colon cancer screening overdue (last FIT test 2023)",
    ],
    decisionSupport: [
      {
        level: "alert",
        title: "BMP Recommended After ACEi Titration",
        detail:
          "Order serum creatinine and potassium within 14 days following Lisinopril increase to 20 mg.",
      },
      {
        level: "info",
        title: "Preventive Care Gap Surfaced",
        detail: "Patient eligible for annual colorectal screening order today.",
      },
    ],
    transcript: [
      {
        speaker: "Clinician",
        time: "00:08",
        text: "Good morning. Before we begin, is it okay if OmniScribe listens quietly so I can focus on you?",
      },
      {
        speaker: "Patient",
        time: "00:14",
        text: "Yes, that's totally fine. My morning blood pressure readings have been hovering around 146 over 90.",
      },
      {
        speaker: "Clinician",
        time: "00:26",
        text: "Any dizziness, chest discomfort, or swelling in your ankles since we started lisinopril?",
      },
      {
        speaker: "Patient",
        time: "00:34",
        text: "No chest pain or swelling, just mild tension headaches on busy mornings.",
      },
      {
        speaker: "Clinician",
        time: "00:45",
        text: "Let's increase lisinopril to 20 mg once daily, check a BMP in two weeks, and send your FIT screening kit.",
      },
    ],
    soap: {
      subjective:
        "54 y/o presents for hypertension follow-up. Reports home AM BP readings averaging 146/90 mmHg with occasional mild morning headaches. Denies chest pain, dyspnea, orthopnea, dizziness, or lower extremity edema.",
      objective:
        "BP 144/88 mmHg (in-clinic), HR 72 bpm, BMI 27.4. RPM 7-day average: 146/90 mmHg. Cardiopulmonary exam: RRR without murmurs; lungs clear bilaterally; no peripheral edema.",
      assessment:
        "1. Essential hypertension (I10), suboptimally controlled on current monotherapy.\n2. Preventive health maintenance — colorectal cancer screening due.",
      plan:
        "• Increase Lisinopril from 10 mg to 20 mg PO daily.\n• Order Basic Metabolic Panel (BMP) in 14 days to monitor renal function and K+.\n• Dispense annual FIT screening kit; continue RPM cuff monitoring; follow up in 4 weeks.",
    },
    billing: {
      emCode: "99214 (Mod MDM)",
      icdCodes: ["I10", "Z12.11"],
      denialRisk: "Low (<1% • Medical necessity verified)",
      rpmLinked: "CPT 99457 RPM sync active",
    },
  },
  {
    id: "cardiology",
    specialty: "Cardiology",
    visitType: "Paroxysmal AFib & Anticoagulation",
    patientLabel: "R. Thompson • 68 y/o • Specialty Consult",
    draftTimeSeconds: 58,
    consentTimestamp: "Verbal consent logged • 10:42:18 AM",
    surfacedHistory: [
      "TTE (4 mos ago): LVEF 55%, mild LA enlargement",
      "CHA2DS2-VASc Score: 3 (HTN, Age ≥65)",
      "CrCl: 68 mL/min — standard Apixaban dosing supported",
    ],
    decisionSupport: [
      {
        level: "alert",
        title: "Anticoagulation Stewardship Check",
        detail:
          "CHA2DS2-VASc = 3 confirms ongoing DOAC indication; renal function supports Apixaban 5 mg BID.",
      },
      {
        level: "info",
        title: "14-Day Ambulatory Patch Eligible",
        detail:
          "Recurrent palpitations support 14-day Zio/ambulatory ECG documentation (CPT 93247).",
      },
    ],
    transcript: [
      {
        speaker: "Clinician",
        time: "00:05",
        text: "With your permission, our ambient scribe will draft today's cardiology note. Tell me about the palpitations.",
      },
      {
        speaker: "Patient",
        time: "00:15",
        text: "Sure. Twice last week my watch alerted an irregular heartbeat lasting about twenty minutes, no fainting.",
      },
      {
        speaker: "Clinician",
        time: "00:31",
        text: "Have you been taking apixaban twice daily and metoprolol succinate without missing doses?",
      },
      {
        speaker: "Patient",
        time: "00:40",
        text: "Yes, taking both every day. No bleeding or bruising issues.",
      },
      {
        speaker: "Clinician",
        time: "00:52",
        text: "We'll continue apixaban 5 mg twice daily, bump metoprolol succinate to 50 mg daily, and place a 14-day ECG patch.",
      },
    ],
    soap: {
      subjective:
        "68 y/o with paroxysmal atrial fibrillation reports 2 brief episodes (~20 min) of palpitations flagged by wearable monitor last week. Adherent to Apixaban 5 mg BID and Metoprolol Succinate 25 mg daily. Denies syncope, angina, or bleeding.",
      objective:
        "BP 126/78 mmHg, HR 78 bpm, SpO2 98% RA. Cardiac: Regular rate and rhythm today, no S3/S4. Prior TTE LVEF 55%, CrCl 68 mL/min.",
      assessment:
        "1. Paroxysmal atrial fibrillation (I48.0), symptomatic breakthrough episodes; CHA2DS2-VASc 3.\n2. Rate control subtherapeutic on 25 mg Metoprolol Succinate.",
      plan:
        "• Continue Apixaban 5 mg PO BID (no bleeding, CrCl 68 mL/min).\n• Titrate Metoprolol Succinate from 25 mg to 50 mg PO daily.\n• Apply 14-day ambulatory ECG patch to quantify AFib burden; follow up in 3 weeks.",
    },
    billing: {
      emCode: "99214 + 93247",
      icdCodes: ["I48.0", "R00.2"],
      denialRisk: "Low (ECG patch medical necessity linked)",
    },
  },
  {
    id: "endocrinology",
    specialty: "Endocrinology & RPM",
    visitType: "Type 2 Diabetes + CGM/RPM Review",
    patientLabel: "S. Patel • 46 y/o • Chronic Care & RPM",
    draftTimeSeconds: 49,
    consentTimestamp: "Verbal consent logged • 02:15:09 PM",
    surfacedHistory: [
      "CGM Time-in-Range (70–180 mg/dL): 64% over past 14 days",
      "Last HbA1c: 7.9% (3 mos ago); UACR 18 mg/g (normal)",
      "Currently on Metformin ER 1000 mg BID + Empagliflozin 10 mg",
    ],
    decisionSupport: [
      {
        level: "alert",
        title: "RPM Time & CGM Interpretation Eligible",
        detail:
          "30-day CGM data review supports CPT 95251 alongside E/M visit without unbundling conflict.",
      },
      {
        level: "info",
        title: "Cardiorenal Protective Therapy Active",
        detail: "SGLT2 inhibitor adherence confirmed; repeat HbA1c due today.",
      },
    ],
    transcript: [
      {
        speaker: "Clinician",
        time: "00:07",
        text: "Thanks for consenting to ambient documentation. Looking at your synced CGM, mornings look steady around 115.",
      },
      {
        speaker: "Patient",
        time: "00:18",
        text: "Mornings are good, though I still spike near 210 after dinner a few nights a week.",
      },
      {
        speaker: "Clinician",
        time: "00:30",
        text: "Any GI upset on metformin or symptoms of low blood sugar overnight?",
      },
      {
        speaker: "Patient",
        time: "00:38",
        text: "No lows overnight and tolerating both medications well.",
      },
      {
        speaker: "Clinician",
        time: "00:49",
        text: "Let's check a repeat A1c today, reinforce post-dinner walks, and review your CGM trends in 6 weeks.",
      },
    ],
    soap: {
      subjective:
        "46 y/o with Type 2 DM presents for CGM/RPM review. Fasting glucose ~115 mg/dL; notes postprandial excursions ~210 mg/dL after dinner 2–3x/week. Good tolerance of Metformin ER and Empagliflozin; denies hypoglycemia.",
      objective:
        "BP 118/74 mmHg, BMI 28.1. CGM 14-day summary: TIR 64%, GMI 7.2%, <1% time below 70 mg/dL. Foot exam: intact 10g monofilament sensation bilaterally.",
      assessment:
        "1. Type 2 diabetes mellitus without complications (E11.9) — improving glycemic control, mild postprandial hyperglycemia.",
      plan:
        "• Continue Metformin ER 1000 mg BID and Empagliflozin 10 mg daily.\n• Order HbA1c and lipid panel today; nutrition counseling on lower-glycemic dinners.\n• Bill CGM interpretation (95251); follow up in 6 weeks.",
    },
    billing: {
      emCode: "99214 + 95251",
      icdCodes: ["E11.9", "Z79.84"],
      denialRisk: "Low (CGM telemetry attached)",
      rpmLinked: "14-day CGM telemetry synced",
    },
  },
];
