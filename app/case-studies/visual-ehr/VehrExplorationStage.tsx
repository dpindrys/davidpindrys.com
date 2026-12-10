import ZoomableProblemImage from "../../components/ZoomableProblemImage";
import { mediaCardClass } from "../frx/FrxExtendedSections";
import {
  frxSectionBodyClass,
  frxSectionIntroStackClass,
  frxStrategyHeadlineClass,
} from "../frx/frxCaseStudyTypography";
import type { vehrExplorationSection, vehrTimelineStages } from "./vehrNarrativeData";

const captionClass = "mt-3 font-sans text-[14px] leading-[1.45] text-black/65";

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

export default function VehrExplorationStage({
  stage,
  className,
  sectionHeadingId,
}: {
  stage: (typeof vehrTimelineStages)[number] | typeof vehrExplorationSection.stage;
  className: string;
  sectionHeadingId?: string;
}) {
  const Heading = sectionHeadingId ? "h2" : "h3";

  return (
    <article className={className}>
      <div className={frxSectionIntroStackClass}>
        <Heading id={sectionHeadingId} className={frxStrategyHeadlineClass}>
          {stage.title}
        </Heading>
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
  );
}
