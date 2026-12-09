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
  findingsLead:
    "Working with Cole highlighted three needs in reconstructing a patient’s story.",
  findings: [
    {
      title: "Connect information across sources",
      body: "Encounters, medications, and results each held part of the story. Understanding the patient meant bringing those pieces together.",
    },
    {
      title: "Understand changes in context",
      body: "A change in a measurement prompted questions about nearby visits, treatments, and results.",
    },
    {
      title: "Move between overview and detail",
      body: "Chart review required both a broad view of the patient’s history and access to specific clinical details.",
    },
  ],
  artifact: {
    src: "/images/vehr/chart.png",
    alt: "Full paper chart page with handwritten notes, orders, and chart tabs",
    caption:
      "Working with Dr. Cole Marolf’s paper charts and notes to understand how he reconstructed a patient’s story.",
  },
} as const;

export const vehrStoryMapSection = {
  eyebrow: "Workflow mapping",
  title: "Mapping how the patient’s story comes together",
  lead:
    "I mapped the questions and information involved in chart review to identify where the interface could better support clinical reasoning.",
} as const;

export const vehrStoryMapStages = [
  "Orient to the patient",
  "Identify changes",
  "Investigate context",
  "Examine details",
] as const;

export const vehrStoryMapLanes = [
  {
    id: "questions",
    label: "Clinical questions",
    tone: "stage",
    cells: [
      "What’s the patient’s history?",
      "What changed, and when?",
      "What else happened around that change?",
      "What information supports my interpretation?",
    ],
  },
  {
    id: "actions",
    label: "Clinician actions",
    tone: "stage",
    cells: [
      "Review diagnoses, encounters, and current treatments.",
      "Compare measurements and findings across dates.",
      "Review nearby encounters, medication changes, and results.",
      "Open relevant notes, measurements, and test results.",
    ],
  },
  {
    id: "breakdowns",
    label: "Workflow breakdowns",
    tone: "breakdown",
    cells: [
      "The patient’s story is spread across separate records.",
      "Dense tables make trends difficult to scan.",
      "Relationships must be reconstructed across views.",
      "Opening individual records can interrupt the broader review.",
    ],
  },
  {
    id: "opportunities",
    label: "Design opportunities",
    tone: "opportunity",
    cells: [
      "Provide a connected overview of the patient’s history.",
      "Make changes and abnormal values easier to see.",
      "Align clinical events on a shared timeline.",
      "Keep supporting details accessible within the overview.",
    ],
  },
] as const;

export const vehrProductVisionSection = {
  eyebrow: "Product vision",
  title: "From record types to clinical context",
  paragraphs: [
    "Traditional EHRs typically organize information by record type, requiring clinicians to reconstruct relationships across separate views.",
    "Cole envisioned a problem-oriented alternative that brought related clinical information together within a longitudinal workspace. Working together, we refined this vision into a structured clinical experience.",
  ],
  source: {
    title: "Source-oriented",
    subtitle: "Organized by record type",
    caption:
      "Clinicians reconstruct relationships across separate information sources.",
  },
  problem: {
    title: "Problem-oriented",
    subtitle: "Organized by clinical context",
    caption:
      "Related clinical information is brought together within a meaningful context.",
  },
  comparisonCaption: "Conceptual comparison of information organization.",
} as const;

export const vehrDesignChallengeSection = {
  eyebrow: "Design challenge",
  title: "Integrating labs and vitals",
  paragraphs: [
    "The longitudinal, domain-based structure established a foundation for organizing clinical information. However, integrating labs and vitals introduced a distinct challenge: measurements needed to communicate both their values and changes over time while remaining aligned with other clinical events.",
    "As the number of measurements increased, conventional tables and graphs competed for space, making it harder to preserve the broader clinical context.",
    "The challenge was to increase information density without sacrificing readability or access to clinical detail.",
  ],
} as const;

export const vehrArchitectureSection = {
  eyebrow: "Information architecture",
  title: "Building the structure behind the clinical story",
  paragraphs: [
    "Working closely with Cole, I used Object-Oriented UX (OOUX) to refine the core clinical objects—encounters, diagnoses, medications, vitals, and tests—and map their relationships.",
    "This helped establish how different clinical domains could coexist within a unified longitudinal workspace and how clinicians could move between the patient overview and supporting clinical details.",
  ],
  objectMap: {
    src: "/images/vehr/map-landscape.png",
    alt: "Wide object map connecting provider, patient, diagnoses, vitals, testing, treatments, and notes",
    zoomSrc: "/images/vehr/map2.png",
    zoomAlt:
      "Expanded object map with additional clinical objects, attributes, and open questions",
  },
  objectMapCaption:
    "Object map highlighting relationships among encounters, diagnoses, medications, vitals, and tests.",
} as const;

export const vehrExplorationSection = {
  eyebrow: "Design exploration and iteration",
  title: "Bringing the patient’s history onto one timeline",
  lead:
    "I explored how a shared timeline could hold the patient’s history, and how measurements could fit into that view alongside other clinical events.",
  stages: [
    {
      id: "timeline",
      title: "Establishing a shared timeline",
      tried:
        "I organized diagnoses and encounters along a shared time axis, allowing events from the same period to line up across rows.",
      learned:
        "The timeline provided a common structure for reviewing the patient’s history. Vitals and lab results introduced another challenge: showing both when a measurement occurred and how its value changed.",
      changed:
        "I extended the timeline with individual line graphs, exploring how measurement trends could sit alongside clinical events.",
      imageSrc: "/images/vehr/foundation.png",
      imageAlt:
        "Early timeline aligning diagnoses and encounter types across dates, with a vitals row below",
      imageNote: "Early shared timeline",
    },
    {
      id: "measurements",
      title: "Fitting measurements into the overview",
      tried:
        "Each measurement had its own line graph aligned to the timeline, keeping individual trends separate and readable.",
      learned:
        "Each graph needed enough vertical space to show variation. As more vitals and lab results were added, the layout grew taller, pushing related information out of view.",
      changed:
        "I shifted the design question from how to fit more graphs onto the screen to how to summarize measurements while making changes and abnormal values visible.",
      imageSrc: "/images/vehr/vitals-linegraph.png",
      imageAlt:
        "Separate line graphs for heart rate, blood pressure, and oxygen saturation on a shared date axis",
      imageNote: "Line graphs for each measurement",
    },
    {
      id: "overlap",
      title: "Looking at an existing approach",
      paragraphs: [
        "Epic’s results view combined measurements in one plot, conserving space but introducing overlapping lines and multiple scales.",
        "Color distinguished one measurement from another. This prompted a different question:",
      ],
      quote:
        "Could color show whether a result was within, above, or below its reference range?",
      imageSrc: "/images/vehr/overload.png",
      imageAlt:
        "EHR results review plotting many lab measurements as overlapping lines on one chart",
      imageNote:
        "Overlapping measurements reduced the space required but increased visual competition.",
    },
  ],
} as const;

export const vehrExperienceSection = {
  eyebrow: "Visual system",
  title: "Adapting heatmaps to the clinical timeline",
  lead:
    "The timeline needed a compact way to show measurements while preserving their relationship to clinical events.",
  rows: [
    {
      id: "patterns",
      title: "Using color to reveal patterns",
      body: "Heatmaps encode values as colored cells, making patterns visible across a compact grid. This offered a way to show more measurements without allocating a separate graph to each one.",
      imageSrc: "/images/vehr/heatmap-greyscale.png",
      imageAlt:
        "Greyscale heatmap across time, with lighter cells for lower values and darker cells for higher values",
    },
    {
      id: "meaning",
      title: "Encoding clinical meaning",
      body: "I mapped color intensity to each result’s deviation from its reference range. Stronger shades highlighted larger departures; lighter shades showed movement toward the range. Exact values remained visible in each cell.",
      imageSrc: "/images/vehr/clinical-heatmap.png",
      imageAlt:
        "Example measurement across time, with teal for values below the reference range, neutral for values within range, and pink for values above range",
    },
  ],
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
