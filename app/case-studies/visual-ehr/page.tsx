import VehrCaseStudyView from "./VehrCaseStudyView";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Making the patient story easier to see",
  description:
    "A visual approach to chart review that connects encounters, diagnoses, medications, and results across time.",
  openGraph: {
    title: "Making the patient story easier to see | David Pindrys",
    description:
      "A visual approach to chart review that connects encounters, diagnoses, medications, and results across time.",
  },
};

export default function VisualEhrCaseStudyPage() {
  return <VehrCaseStudyView />;
}
