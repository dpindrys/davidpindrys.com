import ZoomableProblemImage from "../../components/ZoomableProblemImage";
import { ZoomLightboxGroup } from "../../components/ZoomLightbox";
import OouxExploreCard from "../frx/OouxTermLink";
import { mediaCardClass } from "../frx/FrxExtendedSections";
import {
  frxMetaEyebrowClass,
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
  vehrDesignChallengeSection,
  vehrExperienceSection,
  vehrExplorationSection,
  vehrResearchSection,
} from "./vehrNarrativeData";

const captionClass =
  "mt-3 font-sans text-[14px] leading-[1.45] text-black/65";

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

export function VehrResearchSection() {
  const { artifact, findings, findingsLead } = vehrResearchSection;

  return (
    <section
      id="vehr-nav-research"
      data-vehr-case-study-section=""
      className={`${frxSectionGapClass} ${vehrNavScrollMtClass}`}
      aria-labelledby="vehr-research-heading"
    >
      <p className={frxMetaEyebrowClass}>{vehrResearchSection.eyebrow}</p>
      <div className={`${frxSplitRowGridClass} mt-6 md:items-stretch`}>
        <div className={frxSectionIntroStackClass}>
          <h2 id="vehr-research-heading" className={frxStrategyHeadlineClass}>
            {vehrResearchSection.title}
          </h2>
          <p className={frxSectionBodyClass}>{vehrResearchSection.lead}</p>
          <p className={frxSectionBodyClass}>{vehrResearchSection.follow}</p>
          <h3 className={`${frxStrategyHeadlineClass} mt-4`}>Research findings</h3>
          <p className={frxSectionBodyClass}>{findingsLead}</p>
          <ol className="mt-1 flex list-decimal flex-col gap-4 pl-5">
            {findings.map((finding) => (
              <li key={finding.title} className={frxSectionBodyClass}>
                <span className="font-semibold text-black">
                  {finding.title}
                </span>
                <br />
                {finding.body}
              </li>
            ))}
          </ol>
        </div>
        <figure className={`${mediaCardClass} flex min-h-0 w-full min-w-0 flex-col md:h-full`}>
          <ZoomableProblemImage
            src={artifact.src}
            alt={artifact.alt}
            shellClassName="flex min-h-0 w-full min-w-0 flex-1 flex-col"
            buttonClassName="md:h-full md:min-h-0 md:flex-1"
            imgClassName="block h-auto w-full rounded-md border-0 md:h-full md:object-cover md:object-top"
            elevateOnHover={false}
          />
          <figcaption className={captionClass}>{artifact.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}

export function VehrArchitectureSection() {
  const { objectMap, objectMapCaption } = vehrArchitectureSection;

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
        {vehrArchitectureSection.paragraphs.map((paragraph) => (
          <p key={paragraph} className={frxSectionBodyClass}>
            {paragraph}
          </p>
        ))}
      </div>

      <div className="mt-8 md:mt-10">
        <OouxExploreCard variant="vehr" />
      </div>

      <figure className={`${mediaCardClass} mt-6 w-full md:mt-8`}>
        <ZoomableProblemImage
          src={objectMap.src}
          alt={objectMap.alt}
          zoomSrc={objectMap.zoomSrc}
          zoomAlt={objectMap.zoomAlt}
          shellClassName="w-full min-w-0"
          imgClassName="block h-auto w-full rounded-md border-0"
          elevateOnHover={false}
        />
        <figcaption className={captionClass}>{objectMapCaption}</figcaption>
      </figure>
    </section>
  );
}

export function VehrDesignChallengeSection() {
  return (
    <section
      id="vehr-nav-design-challenge"
      data-vehr-case-study-section=""
      className={`${frxSectionGapClass} ${vehrNavScrollMtClass}`}
      aria-labelledby="vehr-design-challenge-heading"
    >
      <p className={frxMetaEyebrowClass}>{vehrDesignChallengeSection.eyebrow}</p>
      <div className={`${frxSectionIntroStackClass} mt-6 max-w-3xl`}>
        <h2
          id="vehr-design-challenge-heading"
          className={frxStrategyHeadlineClass}
        >
          {vehrDesignChallengeSection.title}
        </h2>
        {vehrDesignChallengeSection.paragraphs.map((paragraph) => (
          <p key={paragraph} className={frxSectionBodyClass}>
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}

export function VehrExplorationSection() {
  return (
    <section
      id="vehr-nav-iteration"
      data-vehr-case-study-section=""
      className={`${frxSectionGapClass} ${vehrNavScrollMtClass}`}
      aria-labelledby="vehr-iteration-heading"
    >
      <p className={frxMetaEyebrowClass}>{vehrExplorationSection.eyebrow}</p>
      <div className={`${frxSectionIntroStackClass} mt-6 max-w-3xl`}>
        <h2 id="vehr-iteration-heading" className={frxStrategyHeadlineClass}>
          {vehrExplorationSection.title}
        </h2>
        <p className={frxSectionBodyClass}>{vehrExplorationSection.lead}</p>
      </div>

      <ZoomLightboxGroup id="vehr-iteration">
        <div className="mt-8 flex w-full flex-col md:mt-10">
          {vehrExplorationSection.stages.map((stage, index) => (
            <article
              key={stage.id}
              className={`${frxSplitRowGridClass} ${
                index === 0 ? "pt-0" : "border-t border-black/10 pt-10 md:pt-12"
              } pb-10 md:pb-12`}
            >
              <div className={frxSectionIntroStackClass}>
                <h3 className={frxSectionTitleClass}>{stage.title}</h3>
                {"tried" in stage ? (
                  <TriedLearnedChanged
                    tried={stage.tried}
                    learned={stage.learned}
                    changed={stage.changed}
                  />
                ) : (
                  <>
                    {stage.paragraphs.map((paragraph) => (
                      <p key={paragraph} className={frxSectionBodyClass}>
                        {paragraph}
                      </p>
                    ))}
                    {"quote" in stage ? (
                      <blockquote
                        className={`${frxSectionBodyClass} border-l-2 border-black/25 pl-4 text-black`}
                      >
                        {stage.quote}
                      </blockquote>
                    ) : null}
                  </>
                )}
              </div>
              <figure className={`${mediaCardClass} min-w-0 w-full`}>
                <ZoomableProblemImage
                  src={stage.imageSrc}
                  alt={stage.imageAlt}
                  shellClassName="w-full min-w-0"
                  imgClassName="block h-auto w-full rounded-md border-0"
                  elevateOnHover={false}
                />
                <figcaption className={captionClass}>{stage.imageNote}</figcaption>
              </figure>
            </article>
          ))}
        </div>
      </ZoomLightboxGroup>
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

      <ZoomLightboxGroup id="vehr-visual-system">
        <div className="mt-8 flex w-full flex-col md:mt-10">
          {vehrExperienceSection.rows.map((row, index) => (
            <article
              key={row.id}
              className={`${frxSplitRowGridClass} ${
                index === 0 ? "pt-0" : "border-t border-black/10 pt-10 md:pt-12"
              } pb-10 md:pb-12`}
            >
              <div className={frxSectionIntroStackClass}>
                <h3 className={frxSectionTitleClass}>{row.title}</h3>
                <p className={frxSectionBodyClass}>{row.body}</p>
              </div>
              <figure className={`${mediaCardClass} min-w-0 w-full`}>
                <ZoomableProblemImage
                  src={row.imageSrc}
                  alt={row.imageAlt}
                  shellClassName="w-full min-w-0"
                  imgClassName="block h-auto w-full rounded-md border-0"
                  elevateOnHover={false}
                />
              </figure>
            </article>
          ))}
        </div>
      </ZoomLightboxGroup>
    </section>
  );
}
