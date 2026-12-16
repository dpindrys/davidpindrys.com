/**
 * Design and validation content for the FRX case study rewrite.
 * Pilot findings stay in validation (not discovery). Distinguish shipped
 * changes from future opportunities; do not invent metrics or quotes.
 */

export const frxInformationSection = {
  eyebrow: "Information architecture",
  title: "Organizing the information staff needed",
  lead:
    "When a patient asked whether a medication had shipped, staff often had to call the pharmacy. I used Object-Oriented UX (OOUX) to connect each prescription with its fills. In the chart, staff could expand the prescription and check the shipped date and tracking link for a particular fill.",
} as const;

export const frxDesignSection = {
  eyebrow: "Pilot & Rollout",
  title: "What the pilot revealed about refill delivery",
  lead:
    "During the pilot, we learned that a patient could return home while their refill still listed a vacation address. Nurses needed to confirm where the next shipment should go and change the destination before submitting the request.",
  workflow: {
    title: "From medication review to refill tracking",
    body:
      "In the workflow rolled out across 2,800+ clinics, the nurse can change the shipping address during medication review. Here, the patient tells the nurse they are home in Massachusetts. The nurse switches delivery from Florida to the home address, reviews the request, and acknowledges the expired-prescription warning. The confirmation gives the nurse a refill number to track the order.",
    caption:
      "The confirmation shows the processing date and refill number. The order appears in Medication Fills in about an hour.",
  },
} as const;

export const frxValidationSection = {
  eyebrow: "Validation and iteration",
  title: "Refining the workflow with clinic staff",
  lead:
    "Annotated prototypes and clinic feedback sharpened hierarchy, timing, and exception messaging before and during the pilot.",
  lessons: [
    {
      id: "hierarchy",
      title: "Clearer hierarchy in the refill list",
      tried:
        "An early refill list exposed status, timing, history, and actions in a dense row so staff could scan everything at once.",
      learned:
        "Clinic staff found the list overloaded. Timing and urgency competed with secondary details, so the next action was harder to find.",
      changed:
        "I kept refill timing, overdue and hold indicators, and the refill action visible in each medication row. Staff could see which medications needed attention, then expand a row for prescription and shipment details.",
      imageSrc: "/images/frx/test1.png",
      imageAlt:
        "Early annotated refill list with dense status, timing, and shipment details",
      imageNote: "Early prototype. Timing, status, and shipment details compete for attention.",
      finalImageSrc: "/images/frx/1.png",
      finalImageAlt: "Final medication list showing refill timing, urgency indicators, and the refill action in each row.",
      finalCaption: "Final design. Staff can scan refill timing and actions with the secondary details collapsed.",
    },
    {
      id: "timing",
      title: "Making timing and expiration clear",
      tried:
        "A Today / Later control for refill timing and an inline warning for expired prescriptions.",
      learned:
        "Staff looked for an actual date and overlooked the expiration warning.",
      changed:
        "I made the refill date explicit and prefilled, and moved the expiration warning into a modal requiring acknowledgment, with instructions for obtaining a new prescription.",
      imageSrc: "/images/frx/test2.png",
      imageAlt:
        "Annotated refill details with Today/Later timing and expired prescription messaging",
      imageNote: "Annotated prototype feedback",
      finalImageSrc: "/images/vehr/orderdate-final.png",
      finalImageAlt: "Final refill request with a prefilled Refill Order Date and a five-to-seven-day shipping estimate underneath.",
      finalCaption: "After testing, staff could review a specific order date before submitting the refill.",
    },
  ],
  pilot: {
    title: "Pilot findings",
    intro:
      "Pilot use with clinic staff surfaced needs that studio testing could not fully reveal. Some shaped shipped refinements; others remain opportunities.",
    implemented: [
      {
        finding:
          "Expired prescriptions and zero refills remaining needed clearer messaging.",
        response:
          "Implemented: stronger in-flow messaging for expired scripts and zero-refill states.",
      },
      {
        finding:
          "Shipping and urgency exceptions still required support.",
        response:
          "Implemented: clearer shipping address review and urgency cues in the refill path.",
      },
    ],
    future: [
      {
        finding:
          "Past-due refills already appeared on the main page alongside other refills.",
        response:
          "Near the end of the project, I designed a dedicated view showing only past-due refills so staff could focus on follow-up. It never reached production.",
      },
      {
        finding:
          "Paper forms also served as reminders and visit-preparation tools.",
        response:
          "Future opportunity: support visit prep and reminder behaviors the paper form carried.",
      },
    ],
  },
} as const;
