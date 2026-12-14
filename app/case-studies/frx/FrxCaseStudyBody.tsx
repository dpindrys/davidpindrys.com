import type { ReactNode } from "react";

import FrxBelowHero from "./FrxBelowHero";
import FrxChallengeCard from "./FrxChallengeCard";
import { FrxSectionsBeforeSolution } from "./FrxExtendedSections";
import FrxImpactSection, { FrxOutcomeTestimonials } from "./FrxImpactSection";
import FrxResearchSection from "./FrxResearchSection";
import FrxServiceBlueprint from "./FrxServiceBlueprint";
import { frxNavScrollMtClass } from "./frxCaseStudyNav";

function NavAnchor({ id, children }: { id: string; children: ReactNode }) {
  return (
    <div id={id} data-frx-case-study-section="" className={frxNavScrollMtClass}>
      {children}
    </div>
  );
}

/**
 * Overview → Outcomes → Challenge → Research → Blueprint → Information → Validation →
 * Final Design → Testimonials (hero lives in FrxCaseStudyView).
 */
export default function FrxCaseStudyBody() {
  return (
    <>
      <NavAnchor id="frx-nav-overview">
        <FrxBelowHero />
      </NavAnchor>

      <FrxImpactSection />

      <FrxChallengeCard />

      <FrxResearchSection />

      <FrxServiceBlueprint />

      <FrxSectionsBeforeSolution />

      <FrxOutcomeTestimonials />
    </>
  );
}
