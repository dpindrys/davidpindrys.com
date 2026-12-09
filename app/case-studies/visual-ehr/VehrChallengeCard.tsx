import ZoomableProblemImage from "../../components/ZoomableProblemImage";
import { vehrChallengeIntro, vehrChallengeMedia } from "./vehrChallengeData";
import { vehrNavScrollMtClass } from "./vehrCaseStudyNav";
import { mediaCardClass } from "../frx/FrxExtendedSections";
import {
  frxFilledBandClass,
  frxMetaEyebrowClass,
  frxSectionBodyClass,
  frxSectionGapClass,
  frxStrategyHeadlineClass,
} from "../frx/frxCaseStudyTypography";

export default function VehrChallengeCard() {
  return (
    <section
      className={`${frxSectionGapClass} ${frxFilledBandClass}`}
      aria-labelledby="vehr-challenge-heading"
    >
      <div
        id="vehr-nav-challenge"
        data-vehr-case-study-section=""
        className={vehrNavScrollMtClass}
      >
        <p className={frxMetaEyebrowClass}>{vehrChallengeIntro.eyebrow}</p>
        <h2
          id="vehr-challenge-heading"
          className={`${frxStrategyHeadlineClass} mt-4 md:mt-5`}
        >
          {vehrChallengeIntro.title}
        </h2>
        {vehrChallengeIntro.body.split("\n\n").map((paragraph) => (
          <p key={paragraph.slice(0, 24)} className={`${frxSectionBodyClass} mt-4`}>
            {paragraph}
          </p>
        ))}

        <div className="mt-8 grid grid-cols-1 gap-4 md:mt-10 md:grid-cols-2 md:gap-6">
          {vehrChallengeMedia.map((item) => (
            <figure key={item.src} className={`${mediaCardClass} min-w-0 bg-white/70`}>
              <ZoomableProblemImage
                src={item.src}
                alt={item.alt}
                shellClassName="w-full min-w-0"
                imgClassName={
                  item.src.endsWith("epic-encounters.png")
                    ? "block aspect-[1153/718] w-full rounded-md border-0 object-cover object-left"
                    : "block h-auto w-full rounded-md border-0"
                }
                elevateOnHover={false}
              />
              <figcaption className="mt-3 font-sans text-[14px] leading-[1.45] text-black/65">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
