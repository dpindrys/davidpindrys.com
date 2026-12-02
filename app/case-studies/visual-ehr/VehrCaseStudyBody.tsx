import type { ReactNode } from "react";

import VehrBelowHero from "./VehrBelowHero";
import VehrChallengeCard from "./VehrChallengeCard";
import VehrClosingSections from "./VehrClosingSections";
import {
  VehrArchitectureSection,
  VehrExperienceSection,
  VehrPrinciplesSection,
  VehrResearchSection,
  VehrValidationSection,
} from "./VehrNarrativeSections";
import { vehrNavScrollMtClass } from "./vehrCaseStudyNav";

function NavAnchor({ id, children }: { id: string; children: ReactNode }) {
  return (
    <div id={id} data-vehr-case-study-section="" className={vehrNavScrollMtClass}>
      {children}
    </div>
  );
}

/**
 * Overview → Challenge → Research → Architecture → Principles →
 * Validation → Final experience → Outcomes (hero lives in VehrCaseStudyView).
 */
export default function VehrCaseStudyBody() {
  return (
    <>
      <NavAnchor id="vehr-nav-overview">
        <VehrBelowHero />
      </NavAnchor>

      <VehrChallengeCard />

      <VehrResearchSection />

      <VehrArchitectureSection />

      <VehrPrinciplesSection />

      <VehrValidationSection />

      <VehrExperienceSection />

      <VehrClosingSections />
    </>
  );
}
