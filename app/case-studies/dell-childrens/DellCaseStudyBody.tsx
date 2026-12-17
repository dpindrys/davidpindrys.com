import {
  frxOutlineCardClass,
  frxSectionBodyClass,
  frxSectionTitleClass,
  frxStrategyHeadlineClass,
} from "../frx/frxCaseStudyTypography";
import { dellIdCardsSection } from "./dellBelowHeroData";
import DellBelowHero from "./DellBelowHero";
import DellPortalComparison from "./DellPortalComparison";

const stevenLongTestimonial = {
  quote:
    "David designed previously unavailable Ascension portal workflows (care team/PCP designation, ID card requests, prior auth) and partnered effectively across product, engineering, and data to keep delivery moving.",
  name: "Steven Long",
  title: "Product Manager, Ascension Studio",
  avatarSrc: "/images/steven.png",
} as const;

const accessibilityTopics = [
  {
    topic: "Text and contrast",
    requirements: [
      { criterion: "1.4.3 Contrast (Minimum)", check: "Normal text has a contrast ratio of at least 4.5:1 against its background. Large text has at least 3:1.", level: "AA" },
      { criterion: "1.4.6 Contrast (Enhanced)", check: "Normal text has a contrast ratio of at least 7:1 against its background. Large text has at least 4.5:1.", level: "AAA" },
      { criterion: "1.4.4 Resize Text", check: "At 200% text size, member names and form labels remain readable and all actions remain available.", level: "AA" },
    ],
  },
  {
    topic: "Images and status labels",
    requirements: [
      { criterion: "1.1.1 Non-text Content", check: "Informative images have equivalent text alternatives. Decorative images have an empty alt attribute.", level: "A" },
      { criterion: "1.4.1 Use of Color", check: "Each claim has a visible text label for its status.", level: "A" },
    ],
  },
  {
    topic: "Keyboard interaction",
    requirements: [
      { criterion: "2.1.1 Keyboard", check: "Members can open a provider profile and select a provider using only a keyboard.", level: "A" },
    ],
  },
];

export default function DellCaseStudyBody() {
  return (
    <>
      <DellBelowHero />
      <section className="scroll-mt-8 mt-12 md:mt-16" id="dell-nav-redesign" aria-labelledby="dchp-redesign-title">
        <h2 id="dchp-redesign-title" className={frxStrategyHeadlineClass}>Helping families find their next step</h2>
        <p className={`${frxSectionBodyClass} mt-3 max-w-3xl`}>
          The original home welcomed families to the plan, but offered little guidance about where to start.
          I brought common tasks into Quick Links and grouped access to each member’s ID card, handbook, and care team
          under their name. A parent looking for a child’s card can start with the child they need it for.
        </p>
        <DellPortalComparison />
      </section>
      <section data-scroll-section id="dell-nav-checklist" aria-labelledby="dchp-checklist-title" className="scroll-mt-8 mt-10 grid items-start gap-5 md:mt-14 md:grid-cols-2 md:gap-8">
        <div>
          <h2 id="dchp-checklist-title" className={frxSectionTitleClass}>WCAG Accessibility Checklist</h2>
          <p className={`${frxSectionBodyClass} mt-3`}>
            I maintained an accessibility checklist during design and implementation. The examples below describe requirements for the member portal. Each level includes the requirements below it: AA includes A, and AAA includes both A and AA.
          </p>
        </div>
        <figure className="min-w-0 rounded-xl border border-black/15 bg-white p-4 md:p-6">
          <table aria-label="Selected accessibility requirements by topic" className="w-full border-collapse text-left text-sm leading-snug">
            <thead className="bg-stone-100">
              <tr>
                <th scope="col" className="border border-black/15 p-2">Criterion and requirement</th>
                <th scope="col" className="border border-black/15 p-2">Criterion level</th>
              </tr>
            </thead>
            {accessibilityTopics.map(({ topic, requirements }) => (
              <tbody key={topic}>
                <tr><th scope="rowgroup" colSpan={2} className="border border-black/15 bg-stone-50 p-2">{topic}</th></tr>
                {requirements.map(({ criterion, check, level }) => (
                  <tr key={criterion}>
                    <th scope="row" className="border border-black/15 p-2 font-normal"><strong className="block">{criterion}</strong>{check}</th>
                    <td className="border border-black/15 p-2 text-center">{level}</td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </figure>
      </section>
      <section data-scroll-section id="dell-nav-home" aria-labelledby="dchp-home-title" className="scroll-mt-8 mt-8 grid items-start gap-5 md:grid-cols-2 md:gap-8">
        <div>
          <h2 id="dchp-home-title" className={frxSectionTitleClass}>Home</h2>
          <p className={`${frxSectionBodyClass} mt-3 max-w-prose`}>
            On a phone, Quick Links and Plan Overview give families two ways in. They can start with a task, like finding a doctor, or with the family member whose coverage they want to check.
          </p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/dellchildrens/home-mobile.png"
          alt="Dell Children’s Health Plan member home on mobile"
          width={740}
          height={786}
          className="block h-auto w-full"
        />
      </section>
      <section data-scroll-section id="dell-nav-care-team" aria-labelledby="dchp-change-provider-title" className="scroll-mt-8 mt-8 grid items-start gap-5 md:grid-cols-2 md:gap-8">
        <div>
          <h2 id="dchp-change-provider-title" className={frxSectionTitleClass}>Change Provider</h2>
          <p className={`${frxSectionBodyClass} mt-3 max-w-prose`}>
            The search starts on the member’s Care Team screen, beside their current primary care physician. Results open near the member’s ZIP code. A parent can change the search area, filter for a Spanish-speaking provider, and review a profile before choosing.
          </p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/dellchildrens/change-mobile.png"
          alt="Dell Children’s Health Plan provider change on mobile"
          width={717}
          height={786}
          className="block h-auto w-full"
        />
      </section>
      <section data-scroll-section id="dell-nav-id-cards" aria-labelledby="dchp-id-cards-title" className="scroll-mt-8 mt-8 grid items-start gap-5 md:grid-cols-2 md:gap-8">
        <div>
          <h2 id="dchp-id-cards-title" className={frxSectionTitleClass}>ID cards</h2>
          <p className={`${frxSectionBodyClass} mt-3 max-w-prose`}>
            {dellIdCardsSection.body}
          </p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/dellchildrens/idcards-mobile.png"
          alt="Dell Children’s Health Plan member ID cards on mobile"
          width={692}
          height={786}
          className="block h-auto w-full"
        />
      </section>
      <section data-scroll-section id="dell-nav-claims" aria-labelledby="dchp-claims-title" className="scroll-mt-8 mt-8 grid items-start gap-5 md:grid-cols-2 md:gap-8">
        <div>
          <h2 id="dchp-claims-title" className={frxSectionTitleClass}>Claims</h2>
          <p className={`${frxSectionBodyClass} mt-3 max-w-prose`}>
            Members can narrow the list by date or family member. Each claim opens to its status, date of service, and cost breakdown, with a link to the explanation of benefits.
          </p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/dellchildrens/claims-mobile.png"
          alt="Dell Children’s Health Plan member claims on mobile"
          width={692}
          height={786}
          className="block h-auto w-full"
        />
      </section>
      <figure className={`${frxOutlineCardClass} mt-10 bg-white/70 md:mt-14`}>
        <blockquote className={frxSectionBodyClass}>
          &ldquo;{stevenLongTestimonial.quote}&rdquo;
        </blockquote>
        <figcaption className="mt-6 flex items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={stevenLongTestimonial.avatarSrc}
            alt="Steven Long"
            width={52}
            height={52}
            className="h-[52px] w-[52px] shrink-0 rounded-full object-cover"
          />
          <span>
            <span className="block font-sans text-[16px] font-semibold leading-[1.4] text-black">
              {stevenLongTestimonial.name}
            </span>
            <span className="mt-1 block font-sans text-[14px] leading-[1.4] text-black/65">
              {stevenLongTestimonial.title}
            </span>
          </span>
        </figcaption>
      </figure>
    </>
  );
}
