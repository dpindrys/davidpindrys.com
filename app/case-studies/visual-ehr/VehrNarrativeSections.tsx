import ZoomableProblemImage from "../../components/ZoomableProblemImage";
import { mediaCardClass } from "../frx/FrxExtendedSections";
import {
  frxMetaEyebrowClass,
  frxOutlineCardClass,
  frxSectionBodyClass,
  frxSectionGapClass,
  frxSectionIntroStackClass,
  frxSectionTitleClass,
  frxSplitRowGridClass,
  frxStrategyHeadlineClass,
} from "../frx/frxCaseStudyTypography";
import { vehrNavScrollMtClass } from "./vehrCaseStudyNav";
import {
  vehrArchitectureSection,
  vehrExperienceSection,
  vehrPrinciplesSection,
  vehrResearchSection,
  vehrValidationSection,
} from "./vehrNarrativeData";

const captionClass =
  "mt-3 font-sans text-[14px] leading-[1.45] text-black/65";
const draftCardClass = [
  frxOutlineCardClass,
  "border-dashed bg-[#F4F2EE]",
].join(" ");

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
    { label: "What I explored", body: tried },
    { label: "What the review revealed", body: learned },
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

export function VehrResearchSection() {
  const { artifact, questions } = vehrResearchSection;

  return (
    <section
      id="vehr-nav-research"
      data-vehr-case-study-section=""
      className={`${frxSectionGapClass} ${vehrNavScrollMtClass}`}
      aria-labelledby="vehr-research-heading"
    >
      <p className={frxMetaEyebrowClass}>{vehrResearchSection.eyebrow}</p>
      <div className={`${frxSplitRowGridClass} mt-6`}>
        <div className={frxSectionIntroStackClass}>
          <h2 id="vehr-research-heading" className={frxStrategyHeadlineClass}>
            {vehrResearchSection.title}
          </h2>
          <p className={frxSectionBodyClass}>{vehrResearchSection.lead}</p>
          <p className={frxSectionBodyClass}>{vehrResearchSection.follow}</p>
        </div>
        <figure className={`${mediaCardClass} min-w-0 w-full`}>
          <ZoomableProblemImage
            src={artifact.src}
            alt={artifact.alt}
            shellClassName="w-full min-w-0"
            imgClassName="block h-auto w-full rounded-md border-0"
            elevateOnHover={false}
          />
          <figcaption className={captionClass}>{artifact.caption}</figcaption>
        </figure>
      </div>

      <div className={`${frxOutlineCardClass} mt-8 bg-white md:mt-10`}>
        <p className="font-sans text-[12px] font-medium uppercase tracking-[0.14em] text-black/60">
          Research questions
        </p>
        <ol className="mt-4 flex list-decimal flex-col gap-3 pl-5">
          {questions.map((question) => (
            <li key={question} className={frxSectionBodyClass}>
              {question}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function VehrArchitectureSection() {
  const { objectMap, mappings } = vehrArchitectureSection;

  return (
    <section
      id="vehr-nav-architecture"
      data-vehr-case-study-section=""
      className={`${frxSectionGapClass} ${vehrNavScrollMtClass}`}
      aria-labelledby="vehr-architecture-heading"
    >
      <p className={frxMetaEyebrowClass}>{vehrArchitectureSection.eyebrow}</p>
      <div className={`${frxSectionIntroStackClass} mt-6 max-w-3xl`}>
        <h2
          id="vehr-architecture-heading"
          className={frxStrategyHeadlineClass}
        >
          {vehrArchitectureSection.title}
        </h2>
        <p className={frxSectionBodyClass}>{vehrArchitectureSection.lead}</p>
        <p className={frxSectionBodyClass}>{vehrArchitectureSection.follow}</p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 md:mt-10 md:grid-cols-2 md:gap-6">
        {mappings.map((item) => (
          <div key={item.question} className={`${frxOutlineCardClass} bg-white`}>
            <p className={`${frxSectionBodyClass} font-semibold text-black`}>
              {item.question}
            </p>
            <p className={`${frxSectionBodyClass} mt-2`}>{item.response}</p>
          </div>
        ))}
      </div>

      <figure className={`${mediaCardClass} mt-8 w-full md:mt-10`}>
        <ZoomableProblemImage
          src={objectMap.src}
          alt={objectMap.alt}
          shellClassName="w-full min-w-0"
          imgClassName="block h-auto w-full rounded-md border-0"
          elevateOnHover={false}
        />
        <figcaption className={captionClass}>{objectMap.caption}</figcaption>
      </figure>
    </section>
  );
}

export function VehrPrinciplesSection() {
  return (
    <section
      id="vehr-nav-principles"
      data-vehr-case-study-section=""
      className={`${frxSectionGapClass} ${vehrNavScrollMtClass}`}
      aria-labelledby="vehr-principles-heading"
    >
      <p className={frxMetaEyebrowClass}>{vehrPrinciplesSection.eyebrow}</p>
      <div className={`${frxSectionIntroStackClass} mt-6 max-w-3xl`}>
        <h2 id="vehr-principles-heading" className={frxStrategyHeadlineClass}>
          {vehrPrinciplesSection.title}
        </h2>
      </div>

      <ol className="mt-8 grid list-none grid-cols-1 gap-4 p-0 md:mt-10 md:grid-cols-3 md:gap-6">
        {vehrPrinciplesSection.principles.map((principle, index) => (
          <li key={principle.title} className={`${frxOutlineCardClass} bg-white`}>
            <p className="font-sans text-[12px] font-medium uppercase tracking-[0.14em] text-black/55">
              0{index + 1}
            </p>
            <h3 className={`${frxSectionTitleClass} mt-3`}>{principle.title}</h3>
            <p className={`${frxSectionBodyClass} mt-2`}>{principle.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function VehrValidationSection() {
  return (
    <section
      id="vehr-nav-validation"
      data-vehr-case-study-section=""
      className={`${frxSectionGapClass} ${vehrNavScrollMtClass}`}
      aria-labelledby="vehr-validation-heading"
    >
      <p className={frxMetaEyebrowClass}>{vehrValidationSection.eyebrow}</p>
      <div className={`${frxSectionIntroStackClass} mt-6 max-w-3xl`}>
        <h2 id="vehr-validation-heading" className={frxStrategyHeadlineClass}>
          {vehrValidationSection.title}
        </h2>
        <p className={frxSectionBodyClass}>{vehrValidationSection.lead}</p>
      </div>

      <div className="mt-8 flex w-full flex-col md:mt-10">
        {vehrValidationSection.lessons.map((lesson, index) => (
          <article
            key={lesson.id}
            className={`${frxSplitRowGridClass} ${
              index === 0 ? "pt-0" : "border-t border-black/10 pt-10 md:pt-12"
            } pb-10 md:pb-12`}
          >
            <div className={frxSectionIntroStackClass}>
              <h3 className={frxSectionTitleClass}>{lesson.title}</h3>
              <TriedLearnedChanged
                tried={lesson.explored}
                learned={lesson.revealed}
                changed={lesson.changed}
              />
            </div>
            <figure className={`${mediaCardClass} min-w-0 w-full`}>
              <ZoomableProblemImage
                src={lesson.imageSrc}
                alt={lesson.imageAlt}
                shellClassName="w-full min-w-0"
                imgClassName="block h-auto w-full rounded-md border-0"
                elevateOnHover={false}
              />
              <figcaption className={captionClass}>{lesson.imageNote}</figcaption>
            </figure>
          </article>
        ))}
      </div>

      <div
        className={`${draftCardClass} mt-2`}
        role="note"
        aria-label={vehrValidationSection.draftPlaceholder.label}
      >
        <p className="font-sans text-[12px] font-medium uppercase tracking-[0.14em] text-black/55">
          {vehrValidationSection.draftPlaceholder.label}
        </p>
        <p className={`${frxSectionBodyClass} mt-3`}>
          {vehrValidationSection.draftPlaceholder.body}
        </p>
      </div>
    </section>
  );
}

export function VehrExperienceSection() {
  return (
    <section
      id="vehr-nav-experience"
      data-vehr-case-study-section=""
      className={`${frxSectionGapClass} ${vehrNavScrollMtClass}`}
      aria-labelledby="vehr-experience-heading"
    >
      <p className={frxMetaEyebrowClass}>{vehrExperienceSection.eyebrow}</p>
      <div className={`${frxSectionIntroStackClass} mt-6 max-w-3xl`}>
        <h2 id="vehr-experience-heading" className={frxStrategyHeadlineClass}>
          {vehrExperienceSection.title}
        </h2>
        <p className={frxSectionBodyClass}>{vehrExperienceSection.lead}</p>
      </div>

      <div className="mt-8 flex w-full flex-col md:mt-10">
        {vehrExperienceSection.blocks.map((block, index) => (
          <article
            key={block.id}
            className={`${
              index === 0 ? "pt-0" : "border-t border-black/10 pt-10 md:pt-12"
            } pb-10 md:pb-12`}
          >
            <div className={`${frxSectionIntroStackClass} max-w-3xl`}>
              <h3 className={frxSectionTitleClass}>{block.title}</h3>
              <p className={frxSectionBodyClass}>{block.body}</p>
            </div>
            <figure className={`${mediaCardClass} mt-6 min-w-0 w-full`}>
              <ZoomableProblemImage
                src={block.imageSrc}
                alt={block.imageAlt}
                shellClassName="w-full min-w-0"
                imgClassName="block h-auto w-full rounded-md border-0"
                elevateOnHover={false}
              />
            </figure>
          </article>
        ))}
      </div>

      <p className={`${frxSectionBodyClass} text-black/65`}>
        {vehrExperienceSection.caveat}
      </p>
    </section>
  );
}
