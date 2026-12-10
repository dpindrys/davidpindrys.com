import ZoomableProblemImage from "../../components/ZoomableProblemImage";
import { ZoomLightboxGroup } from "../../components/ZoomLightbox";
import OouxExploreCard from "../frx/OouxTermLink";
import { mediaCardClass } from "../frx/FrxExtendedSections";
import {
  frxFilledBandClass,
  frxMetaEyebrowClass,
  frxSectionBodyClass,
  frxSectionGapClass,
  frxSectionIntroStackClass,
  frxSectionTitleClass,
  frxSplitRowGridClass,
  frxStrategyHeadlineClass,
} from "../frx/frxCaseStudyTypography";
import VehrExplorationStage from "./VehrExplorationStage";
import { vehrNavScrollMtClass } from "./vehrCaseStudyNav";
import {
  VehrSourceOrientedPanel,
  vehrDiagramCardClass,
} from "./VehrProductVisionSection";
import {
  vehrArchitectureSection,
  vehrExperienceSection,
  vehrExplorationSection,
  vehrResearchSection,
} from "./vehrNarrativeData";

const captionClass =
  "mt-3 font-sans text-[14px] leading-[1.45] text-black/65";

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
      <div className={`${frxSplitRowGridClass} mt-6`}>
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
        <div className="flex w-full min-w-0 flex-col gap-8 md:gap-10">
          <figure className={`${mediaCardClass} w-full min-w-0`}>
            <ZoomableProblemImage
              src={artifact.src}
              alt={artifact.alt}
              zoomSrc={artifact.zoomSrc}
              zoomAlt={artifact.zoomAlt}
              shellClassName="w-full min-w-0"
              imgClassName="block h-auto w-full rounded-md border-0"
              width={1931}
              height={1078}
              elevateOnHover={false}
            />
            <figcaption className={captionClass}>{artifact.caption}</figcaption>
          </figure>
          <div className={vehrDiagramCardClass}>
            <VehrSourceOrientedPanel />
          </div>
        </div>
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

export function VehrExplorationSection() {
  return (
    <section
      id="vehr-nav-iteration"
      data-vehr-case-study-section=""
      className={`${frxSectionGapClass} ${vehrNavScrollMtClass}`}
      aria-labelledby="vehr-iteration-heading"
    >
      <div className={frxFilledBandClass}>
        <p className={frxMetaEyebrowClass}>{vehrExplorationSection.eyebrow}</p>

        <ZoomLightboxGroup id="vehr-iteration">
          <VehrExplorationStage
            stage={vehrExplorationSection.stage}
            sectionHeadingId="vehr-iteration-heading"
            className={`${frxSplitRowGridClass} mt-6`}
          />
        </ZoomLightboxGroup>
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
