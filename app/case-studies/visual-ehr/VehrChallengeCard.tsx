import { vehrChallengeIntro } from "./vehrChallengeData";
import { vehrNavScrollMtClass } from "./vehrCaseStudyNav";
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
      className={frxSectionGapClass}
      aria-labelledby="vehr-challenge-heading"
    >
      <div
        id="vehr-nav-challenge"
        data-vehr-case-study-section=""
        className={vehrNavScrollMtClass}
      >
        <div className={frxFilledBandClass}>
          <p className={frxMetaEyebrowClass}>{vehrChallengeIntro.eyebrow}</p>

          <div className="mt-6 grid w-full grid-cols-1 items-stretch gap-6 md:grid-cols-[minmax(0,1fr)_20rem] md:gap-8">
            <div className="flex min-w-0 flex-col gap-4 text-left">
              <h2 id="vehr-challenge-heading" className={frxStrategyHeadlineClass}>
                {vehrChallengeIntro.title}
              </h2>
              {vehrChallengeIntro.body.split("\n\n").map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className={frxSectionBodyClass}>
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="relative min-h-48 overflow-hidden rounded-[16px] border border-black/15 bg-white/40 md:h-full md:min-h-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/vehr/doctorchallenge.png"
                alt="Clinician reviewing disconnected notes, labs, medications, and a timeline on one screen"
                className="h-auto w-full object-cover object-[72%_center] md:absolute md:inset-0 md:h-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
