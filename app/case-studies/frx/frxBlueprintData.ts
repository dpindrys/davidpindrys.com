/**
 * DRAFT: Retrospective current-state service blueprint reconstructed for this
 * case-study rewrite. It describes the refill workflow before digital refill
 * submission was introduced. Only the Design opportunities row describes
 * potential improvements. Not a verified technical map of New Leaf behavior.
 */

export const frxBlueprintSection = {
  eyebrow: "Service blueprint",
  title: "Existing refill workflow",
  lead:
    "Mapping the existing refill process revealed where clinic staff relied on paper, fax, and phone calls to coordinate with the pharmacy. These handoffs highlighted opportunities to reduce manual work and improve access to refill information.",
  caption: "Retrospective reconstruction based on project materials.",
  opportunities: [
    "Make refill needs and essential prescription details easy to review, in one place.",
    "Enable routine refills and manage exceptions within CareTeamHub.",
    "Provide refill details and controls to support patient communication and address changes.",
  ],
} as const;

export const frxBlueprintStages = [
  "Identify need",
  "Review details",
  "Request refill",
  "Process request",
  "Follow up",
] as const;

export const frxBlueprintLanes = [
  {
    id: "clinic",
    label: "Clinic staff actions",
    cells: [
      "Review weekly refill forms and patient records to identify medications that are due or overdue.",
      "Check prescription and refill details, confirm the patient’s need, and clarify shipping information as needed.",
      "Complete, sign, and fax the refill form, and sometimes call to request the refill.",
      "Coordinate with the pharmacy when a request needs clarification, renewal, or special handling.",
      "Contact the pharmacy when additional shipment or refill information is needed.",
    ],
  },
  {
    id: "touchpoints",
    label: "Touchpoints and visible information",
    cells: [
      "Paper refill lists, refill forms, and patient records in Fresenius CareTeamHub.",
      "Prescription information in FRx records; clarification by phone.",
      "Completed refill form, fax machine, often a phone conversation.",
      "Follow-up calls and requests for additional information.",
      "Pharmacy responses about refill progress, shipment, or delivery.",
    ],
  },
  {
    id: "pharmacy",
    label: "Pharmacy activities",
    cells: [
      "Provide clinics with periodic refill and renewal forms.",
      "Maintain prescription and refill records; clarify eligibility when contacted.",
      "Receive refill requests by fax or phone.",
      "Review and process requests; coordinate outstanding requirements and exceptions with the clinic.",
      "Dispense and ship medication; respond to shipment and delivery questions on the phone.",
    ],
  },
  {
    id: "systems",
    label: "Supporting systems and tools",
    cells: [
      "Pharmacy, paper refill forms and existing clinical records.",
      "Pharmacy, paper refill forms and existing clinical records.",
      "Fax, telephone, and pharmacy intake tools.",
      "Pharmacy prescription-management system, including New Leaf.",
      "Pharmacy shipment records and telephone communication.",
    ],
  },
  {
    id: "breakdowns",
    label: "Workflow breakdowns",
    cells: [
      "Identifying refill needs depends on paper prompts and reviewing individual patient records.",
      "Information is spread across records, forms, and pharmacy conversations.",
      "Printing, signing, faxing, and calling add manual steps.",
      "Renewals, shipping changes, and urgent requests require additional coordination.",
      "Answering shipment questions can require another phone call and time on hold.",
    ],
  },
] as const;
