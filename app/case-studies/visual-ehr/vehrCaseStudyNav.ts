/** Scroll targets in the Visual EHR case study (sidebar nav + scrollspy). */
export const vehrCaseStudyNavSections = [
  { id: "vehr-nav-overview", label: "Overview" },
  { id: "vehr-nav-challenge", label: "Challenge" },
  { id: "vehr-nav-research", label: "Research" },
  { id: "vehr-nav-architecture", label: "Architecture" },
  { id: "vehr-nav-principles", label: "Principles" },
  { id: "vehr-nav-validation", label: "Validation" },
  { id: "vehr-nav-experience", label: "Experience" },
  { id: "vehr-nav-outcomes", label: "Outcomes" },
] as const;

/** Gap above section eyebrows; clears mobile sticky chrome, modest on desktop sidebar. */
export const vehrNavScrollMtClass = "scroll-mt-28 md:scroll-mt-8";

export type VehrCaseStudyNavId =
  (typeof vehrCaseStudyNavSections)[number]["id"];

/** Sidebar title: work name (homepage card tagline). */
export const VEHR_CASE_STUDY_MODAL_TITLE = "Clinical timeline";
/** Sidebar subtitle: client (homepage card client). */
export const VEHR_CASE_STUDY_MODAL_SUBTITLE = "VEHR Technologies";
