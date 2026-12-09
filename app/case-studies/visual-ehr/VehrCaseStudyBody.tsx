import type { ReactNode } from "react";

import VehrBelowHero from "./VehrBelowHero";
import VehrChallengeCard from "./VehrChallengeCard";
import VehrClosingSections from "./VehrClosingSections";
import {
  VehrArchitectureSection,
  VehrDesignChallengeSection,
  VehrExperienceSection,
  VehrExplorationSection,
  VehrResearchSection,
} from "./VehrNarrativeSections";
import VehrProductVisionSection from "./VehrProductVisionSection";
import VehrStoryMapSection from "./VehrStoryMapSection";
import { vehrNavScrollMtClass } from "./vehrCaseStudyNav";

function NavAnchor({ id, children }: { id: string; children: ReactNode }) {
  return (
    <div id={id} data-vehr-case-study-section="" className={vehrNavScrollMtClass}>
      {children}
    </div>
  );
}

/**
 * Overview → Challenge → Product vision → Research → Mapping → Architecture →
 * Design challenge → Iteration → Visual system → Outcomes
 * (hero lives in VehrCaseStudyView).
 */
export default function VehrCaseStudyBody() {
  return (
    <>
      <NavAnchor id="vehr-nav-overview">
        <VehrBelowHero />
      </NavAnchor>

      <VehrChallengeCard />

      <VehrProductVisionSection />

      <VehrResearchSection />

      <VehrStoryMapSection />

      <VehrArchitectureSection />

      <VehrDesignChallengeSection />

      <VehrExplorationSection />

      <VehrExperienceSection />

      <VehrClosingSections />
    </>
  );
}
