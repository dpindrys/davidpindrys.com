import {
  frxMetaEyebrowClass,
  frxSectionBodyClass,
  frxSectionGapClass,
  frxSectionIntroStackClass,
  frxSectionTitleClass,
  frxStrategyHeadlineClass,
} from "../frx/frxCaseStudyTypography";
import { vehrNavScrollMtClass } from "./vehrCaseStudyNav";
import { vehrProductVisionSection } from "./vehrNarrativeData";

/**
 * Shared marks for the four information types. The problem-oriented column
 * regroups the same widths, so the diagram reads as reorganization.
 */
const informationTypes = {
  encounters: { label: "Encounters", fill: "#D4EEFF", border: "#9EC8E4", marks: [36, 52, 28, 44] },
  medications: { label: "Medications", fill: "#FFF0C2", border: "#E2D09A", marks: [48, 32, 40] },
  results: { label: "Lab results", fill: "#CEF3DA", border: "#A8D9B8", marks: [24, 44, 30, 50] },
  diagnoses: { label: "Diagnoses", fill: "#FFD1D4", border: "#E8B0B4", marks: [64, 56] },
} as const;

type InformationType = keyof typeof informationTypes;

const problemContexts = [
  {
    name: "Type 2 diabetes",
    rows: [
      { type: "encounters", label: "Encounters", marks: [36, 52] },
      { type: "medications", label: "Medications", marks: [48, 32] },
      { type: "results", label: "Results", marks: [24, 44] },
    ],
  },
  {
    name: "Hypertension",
    rows: [
      { type: "encounters", label: "Encounters", marks: [28, 44] },
      { type: "medications", label: "Medications", marks: [40] },
      { type: "results", label: "Results", marks: [30, 50] },
    ],
  },
] as const satisfies readonly {
  name: string;
  rows: readonly { type: InformationType; label: string; marks: readonly number[] }[];
}[];

const columnCaptionClass =
  "font-sans text-[14px] leading-[1.45] text-black/65";

function DataMarks({
  type,
  marks,
}: {
  type: InformationType;
  marks: readonly number[];
}) {
  const tone = informationTypes[type];
  return (
    <span className="flex min-w-0 flex-wrap items-center gap-1.5" aria-hidden>
      {marks.map((width, index) => (
        <span
          key={`${type}-${width}-${index}`}
          className="h-2.5 rounded-[3px] border"
          style={{
            width,
            backgroundColor: tone.fill,
            borderColor: tone.border,
          }}
        />
      ))}
    </span>
  );
}

function TypeSwatch({ type }: { type: InformationType }) {
  const tone = informationTypes[type];
  return (
    <span
      aria-hidden
      className="size-2.5 shrink-0 rounded-[3px] border"
      style={{ backgroundColor: tone.fill, borderColor: tone.border }}
    />
  );
}

export default function VehrProductVisionSection() {
  const { source, problem } = vehrProductVisionSection;

  return (
    <section
      id="vehr-nav-vision"
      data-vehr-case-study-section=""
      className={`${frxSectionGapClass} ${vehrNavScrollMtClass}`}
      aria-labelledby="vehr-vision-heading"
    >
      <p className={frxMetaEyebrowClass}>{vehrProductVisionSection.eyebrow}</p>
      <div className={`${frxSectionIntroStackClass} mt-6 max-w-3xl`}>
        <h2 id="vehr-vision-heading" className={frxStrategyHeadlineClass}>
          {vehrProductVisionSection.title}
        </h2>
        {vehrProductVisionSection.paragraphs.map((paragraph) => (
          <p key={paragraph} className={frxSectionBodyClass}>
            {paragraph}
          </p>
        ))}
      </div>

      <figure className="mt-8 md:mt-10">
        <div className="rounded-[16px] border border-black/15 bg-white p-4 md:p-6">
          <ul
            className="flex flex-wrap gap-x-5 gap-y-2"
            aria-label="Information types"
          >
            {(Object.keys(informationTypes) as InformationType[]).map((type) => (
              <li
                key={type}
                className="flex items-center gap-2 font-sans text-[13px] leading-none text-black/75"
              >
                <TypeSwatch type={type} />
                {informationTypes[type].label}
              </li>
            ))}
          </ul>

          <div className="mt-5 grid grid-cols-1 gap-6 md:mt-6 md:grid-cols-2 md:gap-0">
            <div className="flex min-w-0 flex-col md:pr-6">
              <h3 className={frxSectionTitleClass}>{source.title}</h3>
              <p className={`${frxSectionBodyClass} mt-1`}>{source.subtitle}</p>
              <ul className="mt-4 flex list-none flex-col gap-2.5 p-0">
                {(Object.keys(informationTypes) as InformationType[]).map((type) => {
                  const tone = informationTypes[type];
                  return (
                    <li
                      key={type}
                      className="rounded-[12px] border border-black/10 bg-[#F7F6F3] px-3 py-3"
                    >
                      <p className="font-sans text-[14px] font-medium leading-none text-black">
                        {tone.label}
                      </p>
                      <div className="mt-2.5">
                        <DataMarks type={type} marks={tone.marks} />
                      </div>
                    </li>
                  );
                })}
              </ul>
              <p className={`${columnCaptionClass} mt-4 md:mt-auto md:pt-4`}>
                {source.caption}
              </p>
            </div>

            <div className="flex min-w-0 flex-col border-t border-black/10 pt-6 md:border-l md:border-t-0 md:pl-6 md:pt-0">
              <h3 className={frxSectionTitleClass}>{problem.title}</h3>
              <p className={`${frxSectionBodyClass} mt-1`}>{problem.subtitle}</p>
              <ul className="mt-4 flex list-none flex-col gap-3 p-0">
                {problemContexts.map((context) => (
                  <li
                    key={context.name}
                    className="rounded-[12px] border px-3 py-3"
                    style={{
                      backgroundColor: "#F3F8FC",
                      borderColor: "#C5DCEC",
                    }}
                  >
                    <p className="flex items-center gap-2 font-sans text-[14px] font-medium leading-none text-black">
                      <TypeSwatch type="diagnoses" />
                      {context.name}
                    </p>
                    <ul className="mt-3 flex list-none flex-col gap-2 p-0">
                      {context.rows.map((row) => (
                        <li
                          key={`${context.name}-${row.label}`}
                          className="grid grid-cols-[6.75rem_minmax(0,1fr)] items-center gap-2"
                        >
                          <span className="font-sans text-[13px] font-medium leading-none text-black/70">
                            {row.label}
                          </span>
                          <DataMarks type={row.type} marks={row.marks} />
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
              <p className={`${columnCaptionClass} mt-4 md:mt-auto md:pt-4`}>
                {problem.caption}
              </p>
            </div>
          </div>
        </div>
        <figcaption className={`${columnCaptionClass} mt-3`}>
          {vehrProductVisionSection.comparisonCaption}
        </figcaption>
      </figure>
    </section>
  );
}
