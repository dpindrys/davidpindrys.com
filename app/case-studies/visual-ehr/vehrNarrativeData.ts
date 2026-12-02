/**
 * VEHR case-study narrative rewrite.
 * Validation findings stay limited to documented materials. Editorial
 * placeholders mark gaps instead of inventing research evidence.
 */

export const vehrResearchSection = {
  eyebrow: "Research",
  title: "Understanding how a clinician reconstructs the story",
  lead:
    "I worked directly with physician founder Dr. Cole Marolf to understand his chart-review process, including his use of paper charts and handwritten notes.",
  follow:
    "We examined how he moved between information sources, which details he compared, and where the existing interface interrupted his reasoning. I combined these observations with secondary research and the team’s clinical requirements to establish the design foundations.",
  questions: [
    "What does the clinician need to understand first?",
    "Which information needs to be compared across time?",
    "What context changes the interpretation of a result?",
    "When is a summary sufficient, and when is source detail necessary?",
  ],
  artifact: {
    src: "/images/vehr/note.png",
    alt: "Handwritten clinical note and chart materials used while reviewing how information is accessed during a visit",
    caption:
      "Working with Dr. Cole Marolf’s paper charts and notes to understand how he reconstructed a patient’s story.",
  },
} as const;

export const vehrArchitectureSection = {
  eyebrow: "Research synthesis",
  title: "Turning clinical questions into an information structure",
  lead:
    "A recurring requirement was to move between an overview and specific details without losing context.",
  follow:
    "I mapped the core clinical objects—encounters, diagnoses, medications, vitals, and tests—and their relationships. This translated clinical questions into interface requirements.",
  mappings: [
    {
      question: "What changed over time?",
      response: "Align information on a shared timeline.",
    },
    {
      question: "What else happened around that change?",
      response:
        "Keep encounters, treatments, and results in temporal context.",
    },
    {
      question: "What needs closer attention?",
      response: "Give abnormal values a clear visual hierarchy.",
    },
    {
      question: "Where can I investigate further?",
      response: "Provide access to details without abandoning the overview.",
    },
  ],
  objectMap: {
    src: "/images/vehr/map.png",
    alt: "Object map connecting provider, patient, diagnoses, vitals, testing, treatments, and notes",
    caption:
      "Object map highlighting relationships among encounters, diagnoses, medications, vitals, and tests.",
  },
} as const;

export const vehrPrinciplesSection = {
  eyebrow: "Design foundations",
  title: "Supporting understanding from overview to detail",
  // DRAFT synthesis: principles distilled from project materials; not a validated scientific model.
  principles: [
    {
      title: "Make essential information discoverable.",
      body: "Give clinical objects consistent locations, recognizable representations, and clear actions.",
    },
    {
      title: "Preserve context during investigation.",
      body: "Keep surrounding patient history visible while clinicians explore individual events and results.",
    },
    {
      title: "Make meaningful changes easier to notice.",
      body: "Use alignment and visual hierarchy to support comparison across visits.",
    },
  ],
} as const;

export const vehrValidationSection = {
  eyebrow: "Clinical review and iteration",
  title: "Reviewing the design in clinical context",
  lead:
    "Early prototypes were reviewed with Dr. Cole Marolf before presenting the resulting experience. The reviews focused on whether the interface supported clinical reasoning—not on proving clinical effectiveness.",
  lessons: [
    {
      id: "timeline",
      title: "Aligning the story across time",
      explored:
        "I explored a shared visit-column timeline so diagnoses and encounters could be read vertically within a visit or horizontally across history.",
      revealed:
        "Reviewing early wireframes with Cole reinforced that temporal alignment was essential for reconstructing what changed and what surrounded that change.",
      changed:
        "I carried the shared-timeline structure forward and refined how encounter types and diagnosis states read across visits.",
      imageSrc: "/images/vehr/foundation.png",
      imageAlt:
        "Early grayscale timeline wireframe aligning diagnoses and encounters across visit columns",
      imageNote: "Early timeline wireframe",
      documented: true,
    },
    {
      id: "heatmap",
      title: "Replacing competing trend lines",
      explored:
        "I explored alternatives to overlapping multi-scale trend graphs for longitudinal vitals and labs.",
      revealed:
        "Cole’s review highlighted the heatmap’s ability to improve data density while keeping abnormal values clearer to scan.",
      changed:
        "I advanced the heatmap encoding—color for high/low direction and intensity for deviation—while keeping values available for closer inspection.",
      imageSrc: "/images/vehr/vitalsandlabs.png",
      imageAlt:
        "Longitudinal vitals and labs shown as an aligned heatmap across visits",
      imageNote: "Heatmap direction reviewed in clinical context",
      documented: true,
    },
  ],
  draftPlaceholder: {
    label: "Draft",
    body: "Draft: add a documented review finding and resulting design change for detail access without losing place in the overview.",
  },
} as const;

export const vehrExperienceSection = {
  eyebrow: "The final experience",
  title: "Bringing the patient history together",
  lead:
    "The resulting prototype brings clinical objects onto one longitudinal surface so clinicians can move from overview to investigation without reconstructing the story from disconnected modules.",
  blocks: [
    {
      id: "timeline",
      title: "A shared timeline",
      body: "Encounters, diagnoses, medications, vitals, and results align across time. Clinicians can examine a visit vertically or follow a clinical measure horizontally through the patient’s history.",
      imageSrc: "/images/vehr/diagnoses-encounters.png",
      imageAlt:
        "Shared timeline aligning diagnoses and encounters across visits",
    },
    {
      id: "heatmap",
      title: "A clearer hierarchy for results",
      body: "I developed a heatmap approach to reduce the visual competition of overlapping trend lines. Color distinguishes high and low results, while intensity emphasizes deviation from the reference range. Values and supporting details remain available for closer inspection.",
      imageSrc: "/images/vehr/vitalsandlabs.png",
      imageAlt:
        "Vitals and labs heatmap using color and intensity to emphasize deviation from reference ranges",
    },
    {
      id: "detail",
      title: "Detail without losing the overview",
      body: "Expandable information lets clinicians investigate an encounter, diagnosis, or result while retaining the surrounding timeline. Patient-reported symptoms appear alongside other clinical events, adding context to changes over time.",
      imageSrc: "/images/vehr/patientreported.png",
      imageAlt:
        "Patient-reported symptoms aligned on the shared timeline with surrounding clinical events",
    },
  ],
  caveat:
    "Temporal proximity helps investigation; it does not establish causation by itself.",
} as const;

export const vehrOutcomesSection = {
  eyebrow: "Outcome",
  title: "A working foundation for further development",
  body: "Over four months, I translated clinical workflows and requirements into an interactive prototype and reusable component library.\n\nThe work gave the team a concrete way to evaluate the visual EHR concept and a shared foundation for development.",
  prototypeHref: "https://visual-ehr.vercel.app/",
  prototypeImageSrc: "/images/vehr/vehr-hero.png",
  prototypeImageAlt: "VEHR patient timeline and clinical sensemaking interface",
  statusNote: "The product remains in development beyond the prototype delivered in this engagement.",
} as const;
