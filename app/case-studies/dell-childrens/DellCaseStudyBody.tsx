import {
  frxOutlineCardClass,
  frxSectionBodyClass,
  frxSectionTitleClass,
} from "../frx/frxCaseStudyTypography";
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
  { check: "Provide text alternatives for non-text content", level: 0 },
  { check: "Make controls accessible by keyboard", level: 0 },
  { check: "Use more than color to convey information", level: 0 },
  { check: "Provide captions for live video", level: 1 },
  { check: "Meet minimum text contrast requirements", level: 1 },
  { check: "Support text resizing up to 200%", level: 1 },
  { check: "Provide sign language interpretation for prerecorded video", level: 2 },
  { check: "Meet enhanced text contrast requirements", level: 2 },
];

const levelColors = ["bg-[#f4dcdc]", "bg-[#fff1cd]", "bg-[#deecd9]"];

export default function DellCaseStudyBody() {
  return (
    <>
      <DellBelowHero />
      <DellPortalComparison />
      <section data-scroll-section aria-labelledby="dchp-checklist-title" className="mt-10 grid items-start gap-5 md:mt-14 md:grid-cols-2 md:gap-8">
        <div>
          <h2 id="dchp-checklist-title" className={frxSectionTitleClass}>WCAG Accessibility Checklist</h2>
          <p className={`${frxSectionBodyClass} mt-3`}>
            I created and maintained a checklist to help the live product meet WCAG guidelines.
          </p>
        </div>
        <figure className="min-w-0 rounded-xl border border-black/15 bg-white p-4 md:p-6">
          <table aria-label="Selected accessibility checks by WCAG conformance level" className="w-full border-collapse text-left text-sm leading-snug">
            <thead className="bg-stone-100">
              <tr>
                <th scope="col" className="border border-black/15 p-2">Accessibility check</th>
                {["A", "AA", "AAA"].map(level => (
                  <th key={level} scope="col" className="border border-black/15 px-2 py-2 text-center">{level}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {accessibilityChecks.map(({ check, level }) => (
                <tr key={check}>
                  <th scope="row" className="border border-black/15 p-2 font-normal">{check}</th>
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
      <section data-scroll-section aria-labelledby="dchp-home-title" className="mt-8 grid items-start gap-5 md:grid-cols-2 md:gap-8">
        <h2 id="dchp-home-title" className={frxSectionTitleClass}>Home</h2>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/dellchildrens/home-mobile.png"
          alt="Dell Children’s Health Plan member home on mobile"
          width={740}
          height={786}
          className="block h-auto w-full"
        />
      </section>
      <section data-scroll-section aria-labelledby="dchp-change-provider-title" className="mt-8 grid items-start gap-5 md:grid-cols-2 md:gap-8">
        <h2 id="dchp-change-provider-title" className={frxSectionTitleClass}>Change Provider</h2>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/dellchildrens/change-mobile.png"
          alt="Dell Children’s Health Plan provider change on mobile"
          width={717}
          height={786}
          className="block h-auto w-full"
        />
      </section>
      <section data-scroll-section aria-labelledby="dchp-id-cards-title" className="mt-8 grid items-start gap-5 md:grid-cols-2 md:gap-8">
        <h2 id="dchp-id-cards-title" className={frxSectionTitleClass}>ID cards</h2>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/dellchildrens/idcards-mobile.png"
          alt="Dell Children’s Health Plan member ID cards on mobile"
          width={692}
          height={786}
          className="block h-auto w-full"
        />
      </section>
      <section data-scroll-section aria-labelledby="dchp-claims-title" className="mt-8 grid items-start gap-5 md:grid-cols-2 md:gap-8">
        <h2 id="dchp-claims-title" className={frxSectionTitleClass}>Claims</h2>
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
