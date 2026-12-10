import { vehrOverviewSection } from "./vehrBelowHeroData";
import { vehrChallengeIntro } from "./vehrChallengeData";
import {
  vehrArchitectureSection,
  vehrExperienceSection,
  vehrExplorationSection,
  vehrOutcomesSection,
  vehrProductVisionSection,
  vehrResearchSection,
  vehrStoryMapSection,
} from "./vehrNarrativeData";

/** Scroll targets in the Visual EHR case study (sidebar nav + scrollspy). */
export const vehrCaseStudyNavSections = [
  { id: "vehr-nav-overview", label: vehrOverviewSection.eyebrow },
  { id: "vehr-nav-challenge", label: vehrChallengeIntro.eyebrow },
  { id: "vehr-nav-research", label: vehrResearchSection.eyebrow },
  { id: "vehr-nav-mapping", label: vehrStoryMapSection.eyebrow },
  { id: "vehr-nav-architecture", label: vehrArchitectureSection.eyebrow },
  { id: "vehr-nav-vision", label: vehrProductVisionSection.eyebrow },
  { id: "vehr-nav-iteration", label: vehrExplorationSection.eyebrow },
  { id: "vehr-nav-experience", label: vehrExperienceSection.eyebrow },
  { id: "vehr-nav-outcomes", label: vehrOutcomesSection.eyebrow },
] as const;

/** Gap above section eyebrows; clears mobile sticky chrome, modest on desktop sidebar. */
export const vehrNavScrollMtClass = "scroll-mt-28 md:scroll-mt-8";

export type VehrCaseStudyNavId =
  (typeof vehrCaseStudyNavSections)[number]["id"];

/** Sidebar title: work name (homepage card tagline). */
export const VEHR_CASE_STUDY_MODAL_TITLE = "Clinical timeline";
/** Sidebar subtitle: client (homepage card client). */
export const VEHR_CASE_STUDY_MODAL_SUBTITLE = "VEHR Technologies";
