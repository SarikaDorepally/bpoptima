// All data below is mocked. No backend, no database, no live AI call.
// This mirrors what GroundSet's real pipeline produces — the demo just
// plays it back deterministically so the story is never at the mercy
// of a live model call in front of a reviewer.

export const invoice = {
  fileName: "invoice.pdf",
  fileMeta: "184 KB · uploaded just now",
};

export const extractedFields = [
  { label: "Vendor", value: "ABC Pvt Ltd", source: "matched vendor master, ID VN-2291" },
  { label: "Amount", value: "\u20B952,000", source: "line-item sum, OCR confidence 0.98" },
  { label: "GST", value: "18%", source: "matches vendor's registered GST slab" },
  { label: "Invoice date", value: "10 Jul 2026", source: "within current filing period" },
];

export const policy = {
  ruleId: "Rule #12",
  owner: "owned by client finance policy team",
  description: "Invoices under \u20B91,00,000 from a verified vendor with a valid GST match clear automatically for payment queue.",
  conditions: [
    { label: "Invoice amount < \u20B91,00,000", detail: "\u20B952,000 is under threshold", pass: true },
    { label: "Vendor verified", detail: "ABC Pvt Ltd found in vendor master", pass: true },
    { label: "GST valid", detail: "18% matches registered slab", pass: true },
  ],
  result: "PASS",
};

export const decision = {
  status: "APPROVED",
  routedTo: "Routed to payment queue \u00B7 finance sign-off still required",
  note: "Confidence doesn't decide this. The rule does.",
};

export const auditTrail = [
  { time: "10:00:14", event: "Invoice uploaded", detail: "invoice.pdf \u00B7 hash 9f21\u2026" },
  { time: "10:00:15", event: "OCR completed", detail: "4 fields extracted \u00B7 model gs-extract-2.4.1" },
  { time: "10:00:15", event: "Policy #12 applied", detail: "3/3 conditions evaluated, deterministic" },
  { time: "10:00:16", event: "Decision: Approved", detail: "routed to payment queue, human sign-off pending" },
  { time: "10:00:16", event: "Record sealed", detail: "audit-id 8b21-e4c9 \u00B7 append-only" },
];

export const explanation = {
  question: "Why was this approved?",
  reasons: [
    "Rule #12 satisfied",
    "Vendor exists in verified master",
    "GST matched registered slab",
    "Amount below \u20B91,00,000 threshold",
  ],
  footer: "No hallucination. Decision derived from policy, not inferred by a model.",
};
