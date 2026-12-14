export const frxBelowHeroMeta = [
  { label: "Role", value: "UX Design Lead" },
  { label: "Client", value: "Fresenius Medical Care" },
  { label: "Engagement", value: "6 months in 2023" },
  { label: "Status", value: "Launched enterprise-wide" },
] as const;

export const frxHeroFocusPills = [
  "Clinical Workflows",
  "Care Coordination",
  "Enterprise Systems",
] as const;

export const frxBelowHeroSummaryBlock = {
  body:
    "FreseniusRx is Fresenius Medical Care's in-house pharmacy for dialysis patients. I led UX design for a refill workflow within CareTeamHub, the Salesforce application nurses and dietitians use at the point of care, and partnered with the product manager on research. Staff can request refills and track prescription and shipment status directly in the patient chart, replacing paper, fax, and phone follow-ups.\n\nA program manager overseeing four clinics estimated that a large program saves 2–3 hours a week on refill work.",
} as const;

/** Modal/page Overview band above the ROLE / CLIENT meta row. */
export const frxOverviewSection = {
  eyebrow: "Overview",
  body: "I led UX design for a refill workflow in CareTeamHub and partnered with the product manager on research. Nurses and dietitians can request a refill from FreseniusRx and check its shipment status directly in the patient chart.",
} as const;
