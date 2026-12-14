import FrxCaseStudyView from "./FrxCaseStudyView";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "A one-click refill workflow for 2,800+ dialysis clinics",
  description:
    "Designing a refill workflow that lets dialysis clinic staff request medication and check shipment status in the patient chart.",
  openGraph: {
    title: "A one-click refill workflow for 2,800+ dialysis clinics | David Pindrys",
    description:
      "Designing a refill workflow that lets dialysis clinic staff request medication and check shipment status in the patient chart.",
  },
};

export default function FrxCaseStudyPage() {
  return <FrxCaseStudyView />;
}
