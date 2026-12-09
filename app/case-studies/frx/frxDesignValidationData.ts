/**
 * Design and validation content for the FRX case study rewrite.
 * Pilot findings stay in validation (not discovery). Distinguish shipped
 * changes from future opportunities; do not invent metrics or quotes.
 */

export const frxInformationSection = {
  eyebrow: "Information architecture",
  title: "Organizing the information staff needed",
  lead:
    "Working with clinical staff, product, and engineering, I used Object-Oriented UX (OOUX) to model complex information relationships before translating them into a coherent clinical interface.",
} as const;

export const frxDesignSection = {
  eyebrow: "Final Design",
  title: "Turning research into interface decisions",
  lead:
    "The final workflow supports three connected tasks: identifying refill needs, checking prescription and fill history, and reviewing a request before submitting.",
  decisions: [
    {
      id: "review",
      label: "FRX medication list",
      title: "See what needs attention",
      evidence:
        "Staff needed to identify which medications required attention without scanning every prescription detail.",
      response:
        "I prioritized refill timing, overdue and hold indicators, and the refill action in each row. Supporting details remain available on expansion.",
      imageSrc: "/images/frx/1.png",
      imageAlt:
        "Refill list showing medication name, refill need timing, urgency states, and refill actions",
      caption:
        "Secondary details move into the expanded view, keeping refill timing and actions visible.",
    },
    {
      id: "handoff",
      label: "Prescription details",
      title: "Check prescription and fill history",
      evidence:
        "Checking prescription details and previous shipments often required additional coordination with the pharmacy.",
      response:
        "I brought prescription details and fill history into the expanded medication view, including shipped dates, tracking links, and past copays.",
      imageSrc: "/images/frx/scriptdetails.png",
      imageAlt:
        "Expanded medication view with prescription details and medication fills including shipped dates and tracking",
    },
    {
      id: "follow-up",
      label: "Refill workflow",
      title: "Review and submit with clear next steps",
      evidence:
        "Staff needed to verify refill details, recognize when a new prescription was required, and understand what would happen after submission.",
      response:
        "I kept review and submission within the medication record. An acknowledgment modal flags expired prescriptions and explains the next steps. After submission, a confirmation shows the processing date, delivery address, and refill number, with an explanation of when the request will appear in fill history.",
      imageSrc: "/images/frx/refillpanel.png",
      imageAlt:
        "Refill request form. A highlight taps Submit, acknowledges the expired-prescription dialog, and the refill is scheduled.",
      caption:
        "An explicit, prefilled order date replaces the earlier Today/Later interaction.",
    },
  ],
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
        "I progressively disclosed the secondary information, prioritizing the refill need, urgency, and the primary action to take. The secondary details remained available upon expanding the accordion.",
      imageSrc: "/images/frx/test1.png",
      imageAlt:
        "Early annotated refill list with dense status, timing, and shipment details",
      imageNote: "Early annotated prototype",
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
          "Staff still needed a cross-patient view of upcoming refills.",
        response:
          "Future opportunity: a cross-patient refill view beyond the individual chart.",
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
