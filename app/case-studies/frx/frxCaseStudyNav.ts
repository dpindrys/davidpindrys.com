/** Scroll targets in the Frx case study (sidebar nav + scrollspy). */
export const frxCaseStudyNavSections = [
  { id: "frx-nav-overview", label: "Overview" },
  { id: "frx-nav-outcomes", label: "Outcomes" },
  { id: "frx-nav-challenge", label: "The Problem" },
  { id: "frx-nav-research", label: "Research" },
  { id: "frx-nav-blueprint", label: "Blueprint" },
  { id: "frx-nav-information", label: "Architecture" },
  { id: "frx-nav-validation", label: "Validation" },
  { id: "frx-nav-design", label: "Final Design" },
] as const;

/** Gap above section eyebrows; clears mobile sticky chrome, modest on desktop sidebar. */
export const frxNavScrollMtClass = "scroll-mt-28 md:scroll-mt-8";

export type FrxCaseStudyNavId = (typeof frxCaseStudyNavSections)[number]["id"];

export const FRX_CASE_STUDY_MODAL_TITLE = "In-clinic refill workflow";
export const FRX_CASE_STUDY_MODAL_SUBTITLE = "Fresenius Medical Care";
export const FRX_CASE_STUDY_WALKTHROUGH_HEADING = "CareTeamHub walkthrough";
