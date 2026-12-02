export const vehrChallengeIntro = {
  eyebrow: "The challenge",
  title: "Patient information was available. The connections took work.",
  body: "Reviewing a patient’s history meant moving between notes, medication lists, lab results, and encounters. Clinicians had to reconstruct the relationships themselves: what changed, what happened around that change, and what might warrant closer investigation.\n\nDense tables made changes difficult to scan, while overlapping graphs placed measurements with different scales into the same visual space.\n\nThe design challenge was to make those relationships easier to investigate while keeping the underlying clinical detail accessible.",
} as const;

export const vehrChallengeMedia = [
  {
    src: "/images/vehr/source-oriented.png",
    alt: "Illustration of a clinician facing a fragmented, source-oriented electronic chart",
    caption:
      "Source-oriented records keep clinical detail available, but separate the relationships clinicians need to reconstruct.",
  },
  {
    src: "/images/vehr/overload.png",
    alt: "Overlapping multi-scale trend lines where clinically important changes are hard to scan",
    caption:
      "Overlapping graphs with competing scales make meaningful change harder to notice at a glance.",
  },
] as const;

/** Legacy cluster shape retained for unused historical VEHR sections. */
export type VehrChallengeCluster = {
  id: string;
  title: string;
  panelLabel: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  quote: string;
  attribution: string;
};

export const vehrChallengeClusters: readonly VehrChallengeCluster[] = [
  {
    id: "trends-noise",
    title: "Trends become noise quickly",
    panelLabel: "Overloaded",
    description:
      "Labs and vitals are clinically valuable longitudinally, but multi-scale trend views often bury meaningful change in visual noise.",
    imageSrc: "/images/vehr/overload.png",
    imageAlt:
      "Overlapping multi-scale trend lines where clinically important changes are buried in visual noise",
    quote:
      "The trends are technically there, but interpreting them takes work.",
    attribution: "Internal Medicine Physician",
  },
  {
    id: "fragmented-context",
    title: "Clinical context becomes fragmented",
    panelLabel: "Fragmented",
    description:
      "Labs, medications, vitals, notes, and diagnoses often live in separate tabs and workflows.",
    imageSrc: "/images/vehr/epic-encounters.png",
    imageAlt:
      "Epic EHR encounter list organized as disconnected modules across the chart",
    quote:
      "Labs, meds, vitals, notes: everything lives in separate places, so clinical context gets fragmented.",
    attribution: "Hospital Clinician",
  },
  {
    id: "mental-model-mismatch",
    title: "Mental model mismatch",
    panelLabel: "Mismatched",
    description:
      "Most EHRs reflect how information is stored rather than how clinicians naturally reconstruct patient history.",
    imageSrc: "/images/vehr/map.png",
    imageAlt:
      "Clinical workflow map connecting problems, events, and outcomes across patient history",
    quote:
      "Rather than an HPI followed by a chart scavenger hunt, the clinician's mind desires a story enfolded with history.",
    attribution: "Cole Marolf, MD",
  },
] as const;
