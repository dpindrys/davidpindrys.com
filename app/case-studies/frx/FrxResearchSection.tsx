import { ZoomLightboxGroup } from "../../components/ZoomLightbox";
import ZoomableProblemImage from "../../components/ZoomableProblemImage";
import ZoomableProblemMediaPair from "../../components/ZoomableProblemMediaPair";
import { frxNavScrollMtClass } from "./frxCaseStudyNav";
import { frxResearchSection } from "./frxResearchData";
import {
  frxMetaEyebrowClass,
  frxOutlineCardClass,
  frxSectionBodyClass,
  frxSectionGapClass,
  frxSectionIntroStackClass,
  frxSplitRowGridClass,
  frxStrategyHeadlineClass,
} from "./frxCaseStudyTypography";

const mediaCardClass = `${frxOutlineCardClass} overflow-hidden bg-white`;
const captionClass =
  "mt-3 font-sans text-[14px] leading-[1.45] text-black/65";

export default function FrxResearchSection() {
  const { observation, refillForms, findings } = frxResearchSection;

  return (
    <section
      id="frx-nav-research"
      data-frx-case-study-section=""
      className={`${frxSectionGapClass} ${frxNavScrollMtClass}`}
      aria-labelledby="frx-research-heading"
    >
      <p className={frxMetaEyebrowClass}>{frxResearchSection.eyebrow}</p>
      <ZoomLightboxGroup id="frx-research">
        <div className="mt-6 flex w-full flex-col gap-8 md:gap-10">
          <div className={frxSplitRowGridClass}>
            <div className={frxSectionIntroStackClass}>
              <h2 id="frx-research-heading" className={frxStrategyHeadlineClass}>
                {frxResearchSection.title}
              </h2>
              <p className={frxSectionBodyClass}>{frxResearchSection.lead}</p>
              <p className={frxSectionBodyClass}>{frxResearchSection.focus}</p>
            </div>
            <figure className={`${mediaCardClass} min-w-0 w-full`}>
              <div className="grid w-full min-w-0 grid-cols-2 gap-3 md:gap-4 [&_img]:shadow-[0_8px_24px_-12px_rgba(0,0,0,0.28),0_2px_8px_-4px_rgba(0,0,0,0.12)]">
                <ZoomableProblemMediaPair
                  dialogLabel="Annotated refill forms"
                  items={refillForms.images.map((image) => ({
                    kind: "image" as const,
                    src: image.src,
                    alt: image.alt,
                  }))}
                />
              </div>
              <figcaption className={captionClass}>
                {refillForms.caption}
              </figcaption>
            </figure>
          </div>

          <div className={frxSplitRowGridClass}>
            <div className={frxSectionIntroStackClass}>
              <h3 className={frxStrategyHeadlineClass}>Research findings</h3>
              <ol className="mt-1 flex list-decimal flex-col gap-4 pl-5">
                {findings.map((finding) => (
                  <li key={finding.title} className={frxSectionBodyClass}>
                    <span className="font-semibold text-black">
                      {finding.title}
                    </span>{" "}
                    {finding.body}
                  </li>
                ))}
              </ol>
            </div>

            <figure className={`${mediaCardClass} min-w-0 w-full`}>
              <ZoomableProblemImage
                src={observation.src}
                alt={observation.alt}
                shellClassName="w-full min-w-0"
                imgClassName="block h-auto w-full rounded-md border-0"
                elevateOnHover={false}
              />
              <figcaption className={captionClass}>
                {observation.caption}
              </figcaption>
            </figure>
          </div>
        </div>
      </ZoomLightboxGroup>
    </section>
  );
}
