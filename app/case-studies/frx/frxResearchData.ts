/**
 * DRAFT: Newly proposed research framing for this case-study rewrite.
 * Treat methods below as reconstructed narrative rather than a verified study protocol.
 * Do not invent participant counts, quotations, or discovery metrics.
 */

export const frxResearchSection = {
  eyebrow: "Research",
  title: "Understanding the work behind a refill",
  // DRAFT research activity summary — compressed-timeline collaboration with PM.
  lead:
    "Working on a compressed timeline, I partnered with the product manager to understand how clinic staff coordinated refills with the pharmacy. We combined conversations with nurses and dietitians, existing refill forms, and early interface reviews to identify the information and decisions staff needed at each step.",
  focus:
    "We focused on how staff identified due and overdue refills, handled exceptions, and accessed information for patient communication.",
  findings: [
    {
      title: "Refills involved more than placing an order.",
      body: "Staff needed to check prescription eligibility, timing, shipping details, and patient authorization before submitting.",
    },
    {
      title: "Follow-up created additional work.",
      body: "Answering a patient’s delivery question often meant contacting the pharmacy, even when the refill had already shipped.",
    },
    {
      title: "Routine refills and exceptions required different support.",
      body: "Expired prescriptions, exhausted refills, and urgent requests complicated an otherwise straightforward transaction.",
    },
  ],
  observation: {
    src: "/images/frx/disconnected.png",
    alt: "Clinic staff member explaining refill work beside a laptop and paper forms on a desk",
    caption: "Observing how clinic staff coordinated refill work across paper, systems, and phone calls.",
  },
  refillForms: {
    caption:
      "Existing refill forms used to identify the information staff needed before submitting a request.",
    images: [
      {
        src: "/images/frx/refill-forms.png",
        alt: "Annotated paper refill forms showing the fields clinic staff completed before faxing FreseniusRx",
      },
      {
        src: "/images/frx/refill-form2.png",
        alt: "Additional annotated paper refill form used in clinic refill workflows",
      },
    ],
  },
} as const;
