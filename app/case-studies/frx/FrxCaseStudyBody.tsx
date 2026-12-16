import type { ReactNode } from "react";

import FrxBelowHero from "./FrxBelowHero";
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
 * Overview (including the problem) → Outcomes → Research → Blueprint → Information → Validation →
 * Pilot & Rollout → Testimonials (hero lives in FrxCaseStudyView).
 */
export default function FrxCaseStudyBody() {
  return (
    <>
      <NavAnchor id="frx-nav-overview">
        <FrxBelowHero />
      </NavAnchor>

      <FrxImpactSection />

      <FrxResearchSection />

      <FrxServiceBlueprint />

      <FrxSectionsBeforeSolution />

      <FrxOutcomeTestimonials />
    </>
  );
}
