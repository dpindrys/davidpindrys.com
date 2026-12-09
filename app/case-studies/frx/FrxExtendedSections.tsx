import type { ReactNode } from "react";

import { ZoomLightboxGroup } from "../../components/ZoomLightbox";
import ZoomableProblemImage from "../../components/ZoomableProblemImage";
import ZoomableProblemMediaPair from "../../components/ZoomableProblemMediaPair";
// import FrxPrototypeScanGallery from "./FrxPrototypeScanGallery";
import FrxRefillSubmitSequence from "./FrxRefillSubmitSequence";
import OouxExploreCard from "./OouxTermLink";
import {
  frxDesignSection,
  frxInformationSection,
  frxValidationSection,
} from "./frxDesignValidationData";
import { frxNavScrollMtClass } from "./frxCaseStudyNav";
import {
  frxMetaEyebrowClass,
  frxOutlineCardClass,
  frxSectionBodyClass,
  frxSectionGapClass,
  frxSectionIntroStackClass,
  frxSectionTitleClass,
  frxSplitRowGridClass,
  frxStrategyHeadlineClass,
} from "./frxCaseStudyTypography";

const mediaCardClass = `${frxOutlineCardClass} overflow-hidden bg-white`;
const zoomMediaShellClass = "min-w-0 w-full";

/** Legacy exports for DCHP, OVCP, VEHR — unchanged large type. */
export const rowHeadingClass =
  "font-sans text-[22px] md:text-[24px] font-semibold leading-[1.25] tracking-tight text-black";
export const rowBodyTextClass =
  "font-sans text-[22px] md:text-[24px] font-normal leading-[1.45] text-black/80";
export const rowBodyClass = `mt-4 ${rowBodyTextClass}`;

/** Text left, visual right; mobile stacks text first. */
export function FrxProcessRowShell({
  left,
  children,
  isFirst,
  align = "center",
}: {
  left: ReactNode;
  children: ReactNode;
  isFirst?: boolean;
  align?: "center" | "start";
}) {
  const itemAlign =
    align === "start" ? "md:items-start" : "md:items-center";
  return (
    <div
      className={`grid grid-cols-1 gap-6 md:grid-cols-2 ${itemAlign} md:gap-8 lg:gap-10 ${isFirst ? "pt-0" : "border-t border-black/10 pt-10 md:pt-12"} pb-10 md:pb-12`}
    >
      <div className="order-1 flex min-w-0 flex-col gap-0 md:order-none">
        {left}
      </div>
      <div className="order-2 min-w-0 w-full md:order-none">{children}</div>
    </div>
  );
}

/** Numbering lives in `title` string. */
export function FrxProcessRow({
  title,
  body,
  children,
  isFirst,
  align = "center",
}: {
  title: string;
  body: string;
  children: ReactNode;
  isFirst?: boolean;
  align?: "center" | "start";
}) {
  return (
    <FrxProcessRowShell
      isFirst={isFirst}
      align={align}
      left={
        <div className={frxSectionIntroStackClass}>
          <h3 className={frxSectionTitleClass}>{title}</h3>
          <p className={frxSectionBodyClass}>{body}</p>
        </div>
      }
    >
      {children}
    </FrxProcessRowShell>
  );
}

export { mediaCardClass, frxStrategyHeadlineClass };

const strategyMedia = [
  {
    kind: "image" as const,
    src: "/images/frx/objectmap.png",
    alt: "Object map of refill workflow: patients, medications, prescriptions, refills, and related entities",
  },
  {
    kind: "video" as const,
    src: "/videos/frx/fresenius-objectwireframe.mp4",
    label: "Early object wireframe prototype connecting refill workflow steps",
  },
];

function TriedLearnedChanged({
  tried,
  learned,
  changed,
}: {
  tried: string;
  learned: string;
  changed: string;
}) {
  const rows = [
    { label: "What we tried", body: tried },
    { label: "What we learned", body: learned },
    { label: "What changed", body: changed },
  ] as const;

  return (
    <dl className="mt-4 flex flex-col gap-3">
      {rows.map((row) => (
        <div key={row.label}>
          <dt className={`${frxSectionBodyClass} font-semibold text-black`}>
            {row.label}
          </dt>
          <dd className={`${frxSectionBodyClass} mt-1`}>{row.body}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Information → Validation → Final Design (after research/blueprint). */
export function FrxSectionsBeforeSolution() {
  return (
    <>
      <section
        id="frx-nav-information"
        data-frx-case-study-section=""
        className={`${frxSectionGapClass} ${frxNavScrollMtClass}`}
        aria-labelledby="frx-information-heading"
      >
        <p className={frxMetaEyebrowClass}>{frxInformationSection.eyebrow}</p>
        <div className="mt-6 flex w-full flex-col gap-6 md:gap-8">
          <div className={`${frxSectionIntroStackClass} max-w-3xl`}>
            <h2
              id="frx-information-heading"
              className={frxStrategyHeadlineClass}
            >
              {frxInformationSection.title}
            </h2>
            <p className={frxSectionBodyClass}>{frxInformationSection.lead}</p>
          </div>

          <OouxExploreCard />

          <ZoomLightboxGroup id="frx-architecture">
            <div
              className={`${mediaCardClass} grid w-full min-w-0 grid-cols-1 gap-4 md:grid-cols-2 md:gap-5`}
            >
              <ZoomableProblemMediaPair
                dialogLabel="Refill object map and early wireframe"
                items={strategyMedia}
              />
            </div>
          </ZoomLightboxGroup>
        </div>
      </section>

      <section
        id="frx-nav-validation"
        data-frx-case-study-section=""
        className={`${frxSectionGapClass} ${frxNavScrollMtClass}`}
        aria-labelledby="frx-validation-heading"
      >
        <p className={frxMetaEyebrowClass}>{frxValidationSection.eyebrow}</p>
        <div className={`${frxSectionIntroStackClass} mt-6 max-w-3xl`}>
          <h2 id="frx-validation-heading" className={frxStrategyHeadlineClass}>
            {frxValidationSection.title}
          </h2>
          <p className={frxSectionBodyClass}>{frxValidationSection.lead}</p>
        </div>

        <ZoomLightboxGroup id="frx-validation">
          <div className="mt-8 flex w-full flex-col md:mt-10">
            {frxValidationSection.lessons.map((lesson, index) => (
              <article
                key={lesson.id}
                className={`${frxSplitRowGridClass} ${
                  index === 0
                    ? "pt-0"
                    : "border-t border-black/10 pt-10 md:pt-12"
                } pb-10 md:pb-12`}
              >
                <div className={frxSectionIntroStackClass}>
                  <h3 className={frxSectionTitleClass}>{lesson.title}</h3>
                  <TriedLearnedChanged
                    tried={lesson.tried}
                    learned={lesson.learned}
                    changed={lesson.changed}
                  />
                </div>
                <figure className={`${mediaCardClass} min-w-0 w-full`}>
                  <ZoomableProblemImage
                    src={lesson.imageSrc}
                    alt={lesson.imageAlt}
                    shellClassName="w-full min-w-0"
                    imgClassName={
                      lesson.id === "timing"
                        ? "block h-auto w-full rounded-md border-b border-black/10"
                        : "block h-auto w-full rounded-md border-0"
                    }
                    elevateOnHover={false}
                  />
                  <figcaption className="mt-3 font-sans text-[14px] leading-[1.45] text-black/65">
                    {lesson.imageNote}
                  </figcaption>
                </figure>
              </article>
            ))}
          </div>
        </ZoomLightboxGroup>

        {/* Pilot findings — restore when ready
        <div className={`${frxSplitRowGridClass} border-t border-black/10 pt-10 md:pt-12`}>
          <div className={frxSectionIntroStackClass}>
            <h3 className={frxSectionTitleClass}>
              {frxValidationSection.pilot.title}
            </h3>
            <p className={frxSectionBodyClass}>
              {frxValidationSection.pilot.intro}
            </p>
            <div className="mt-2 flex flex-col gap-5">
              <div>
                <p className="font-sans text-[12px] font-medium uppercase tracking-[0.12em] text-black/55">
                  Implemented refinements
                </p>
                <ul className="mt-3 flex list-disc flex-col gap-3 pl-5">
                  {frxValidationSection.pilot.implemented.map((item) => (
                    <li key={item.finding} className={frxSectionBodyClass}>
                      <span className="text-black/80">{item.finding}</span>{" "}
                      <span className="text-black/65">{item.response}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-sans text-[12px] font-medium uppercase tracking-[0.12em] text-black/55">
                  Future opportunities
                </p>
                <ul className="mt-3 flex list-disc flex-col gap-3 pl-5">
                  {frxValidationSection.pilot.future.map((item) => (
                    <li key={item.finding} className={frxSectionBodyClass}>
                      <span className="text-black/80">{item.finding}</span>{" "}
                      <span className="text-black/65">{item.response}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="min-w-0 w-full">
            <FrxPrototypeScanGallery />
          </div>
        </div>
        */}
      </section>

      <section
        id="frx-nav-design"
        data-frx-case-study-section=""
        className={`${frxSectionGapClass} ${frxNavScrollMtClass}`}
        aria-labelledby="frx-design-heading"
      >
        <p className={frxMetaEyebrowClass}>{frxDesignSection.eyebrow}</p>
        <div className={`${frxSectionIntroStackClass} mt-6 max-w-3xl`}>
          <h2 id="frx-design-heading" className={frxStrategyHeadlineClass}>
            {frxDesignSection.title}
          </h2>
          <p className={frxSectionBodyClass}>{frxDesignSection.lead}</p>
        </div>

        <ZoomLightboxGroup id="frx-design">
          <div className="mt-8 flex w-full flex-col md:mt-10">
            {frxDesignSection.decisions.map((decision, index) => (
              <article
                key={decision.id}
                className={`${frxSplitRowGridClass} ${
                  index === 0
                    ? "pt-0"
                    : "border-t border-black/10 pt-10 md:pt-12"
                } pb-10 md:pb-12`}
              >
                <div className={frxSectionIntroStackClass}>
                  <p className="font-sans text-[12px] font-medium uppercase tracking-[0.14em] text-black/55">
                    {decision.label}
                  </p>
                  <h3 className={frxSectionTitleClass}>{decision.title}</h3>
                  <div>
                    <p
                      className={`${frxSectionBodyClass} font-semibold text-black`}
                    >
                      Evidence
                    </p>
                    <p className={`${frxSectionBodyClass} mt-1`}>
                      {decision.evidence}
                    </p>
                  </div>
                  <div>
                    <p
                      className={`${frxSectionBodyClass} font-semibold text-black`}
                    >
                      Design response
                    </p>
                    <p className={`${frxSectionBodyClass} mt-1`}>
                      {decision.response}
                    </p>
                  </div>
                </div>
                <figure
                  className={`${
                    decision.id === "follow-up"
                      ? `${frxOutlineCardClass} overflow-visible bg-white`
                      : mediaCardClass
                  } min-w-0 w-full`}
                >
                  {decision.id === "follow-up" ? (
                    <FrxRefillSubmitSequence />
                  ) : (
                    <ZoomableProblemImage
                      src={decision.imageSrc}
                      alt={decision.imageAlt}
                      shellClassName="w-full min-w-0"
                      imgClassName="block h-auto w-full rounded-md border-0"
                      elevateOnHover={false}
                    />
                  )}
                  {"caption" in decision && decision.caption ? (
                    <figcaption className="mt-3 font-sans text-[14px] leading-[1.45] text-black/65">
                      {decision.caption}
                    </figcaption>
                  ) : null}
                </figure>
              </article>
            ))}
          </div>
        </ZoomLightboxGroup>
      </section>
    </>
  );
}
