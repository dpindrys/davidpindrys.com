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

// Representative entries from the project checklist, grouped by conformance level.
const accessibilityChecks = [
  { criterion: "1.1.1 Non-text Content", check: "Give informative images an equivalent text alternative. Mark decorative images with an empty alt attribute.", level: 0 },
  { criterion: "2.1.1 Keyboard", check: "Complete provider selection using a keyboard alone, including opening a profile and activating the selection control.", level: 0 },
  { criterion: "1.4.1 Use of Color", check: "Identify claim status with visible text so its meaning is available independently of color.", level: 0 },
  { criterion: "1.2.4 Captions (Live)", check: "For live synchronized media, provide captions for the live audio.", level: 1 },
  { criterion: "1.4.3 Contrast (Minimum)", check: "Check text against its background. Normal text requires at least 4.5:1 contrast and large text 3:1, subject to the criterion’s exceptions.", level: 1 },
  { criterion: "1.4.4 Resize Text", check: "Resize text to 200% and verify that member names, form labels, and actions remain available without loss of content or functionality.", level: 1 },
  { criterion: "1.2.6 Sign Language (Prerecorded)", check: "For prerecorded synchronized media, provide sign language interpretation for the audio.", level: 2 },
  { criterion: "1.4.6 Contrast (Enhanced)", check: "For enhanced contrast, check normal text at 7:1 and large text at 4.5:1, subject to the criterion’s exceptions.", level: 2 },
];

const levelColors = ["bg-[#f4dcdc]", "bg-[#fff1cd]", "bg-[#deecd9]"];

export default function DellCaseStudyBody() {
  return (
    <>
      <DellBelowHero />
      <section className="scroll-mt-8 mt-12 md:mt-16" id="dell-nav-redesign" aria-labelledby="dchp-redesign-title">
        <h2 id="dchp-redesign-title" className={frxStrategyHeadlineClass}>Helping families find their next step</h2>
        <p className={`${frxSectionBodyClass} mt-3 max-w-3xl`}>
          The original home welcomed families to the plan, but offered little guidance about where to start.
          I brought common tasks into Quick Links and grouped each member’s ID card, handbook, and care team
          under their name. A parent looking for a child’s card can start with the child they need it for.
        </p>
        <DellPortalComparison />
      </section>
      <section data-scroll-section id="dell-nav-checklist" aria-labelledby="dchp-checklist-title" className="scroll-mt-8 mt-10 grid items-start gap-5 md:mt-14 md:grid-cols-2 md:gap-8">
        <div>
          <h2 id="dchp-checklist-title" className={frxSectionTitleClass}>WCAG Accessibility Checklist</h2>
          <p className={`${frxSectionBodyClass} mt-3`}>
            I maintained an accessibility checklist during design and implementation. These example checks pair WCAG success criteria with testable behaviors. A checkmark indicates that the criterion is required at that conformance level.
          </p>
        </div>
        <figure className="min-w-0 rounded-xl border border-black/15 bg-white p-4 md:p-6">
          <table aria-label="Selected accessibility checks by WCAG conformance level" className="w-full border-collapse text-left text-sm leading-snug">
            <thead className="bg-stone-100">
              <tr>
                <th scope="col" className="border border-black/15 p-2">Criterion and example check</th>
                {["A", "AA", "AAA"].map(level => (
                  <th key={level} scope="col" className="border border-black/15 px-2 py-2 text-center">{level}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {accessibilityChecks.map(({ criterion, check, level }) => (
                <tr key={criterion}>
                  <th scope="row" className="border border-black/15 p-2 font-normal"><strong className="block">{criterion}</strong>{check}</th>
                  {[0, 1, 2].map(column => (
                    <td key={column} className={`border border-black/15 text-center ${column >= level ? levelColors[level] : ""}`}>
                      {column >= level && <><span aria-hidden="true">✓</span><span className="sr-only">Applies</span></>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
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
