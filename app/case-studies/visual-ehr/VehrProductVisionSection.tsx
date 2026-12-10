import { ZoomLightboxGroup } from "../../components/ZoomLightbox";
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
import VehrExplorationStage from "./VehrExplorationStage";
import { vehrProductVisionSection, vehrTimelineStages } from "./vehrNarrativeData";

/**
 * One set of record markers. Source-oriented lanes show every marker of a
 * type; problem-oriented groups filter the same markers by diagnosis.
 */
const recordTypes = {
  encounters: { label: "Encounters", fill: "#D4EEFF", border: "#9EC8E4" },
  medications: { label: "Medications", fill: "#FFF0C2", border: "#E2D09A" },
  results: { label: "Lab results", fill: "#CEF3DA", border: "#A8D9B8" },
  diagnoses: { label: "Diagnoses", fill: "#FFD1D4", border: "#E8B0B4" },
} as const;

type RecordType = keyof typeof recordTypes;

const clinicalProblems = [
  { id: "t2d", name: "Type 2 diabetes" },
  { id: "htn", name: "Hypertension" },
] as const;

type ProblemId = (typeof clinicalProblems)[number]["id"];

const recordMarks: Record<
  RecordType,
  readonly { width: number; problem: ProblemId }[]
> = {
  encounters: [
    { width: 36, problem: "t2d" },
    { width: 52, problem: "t2d" },
    { width: 28, problem: "htn" },
    { width: 44, problem: "htn" },
  ],
  medications: [
    { width: 48, problem: "t2d" },
    { width: 32, problem: "t2d" },
    { width: 40, problem: "htn" },
  ],
  results: [
    { width: 24, problem: "t2d" },
    { width: 44, problem: "t2d" },
    { width: 30, problem: "htn" },
    { width: 50, problem: "htn" },
  ],
  diagnoses: [
    { width: 64, problem: "t2d" },
    { width: 56, problem: "htn" },
  ],
};

/** Records nested under a diagnosis. The diagnosis marker itself is the heading. */
const groupedRecordTypes = [
  "encounters",
  "medications",
  "results",
] as const satisfies readonly RecordType[];

const sourceLaneOrder = [
  "diagnoses",
  "encounters",
  "medications",
  "results",
] as const satisfies readonly RecordType[];

const columnCaptionClass =
  "font-sans text-[14px] leading-[1.45] text-black/65";

export const vehrDiagramCardClass = `${frxOutlineCardClass} min-w-0 overflow-hidden bg-white`;

function DataMarks({
  type,
  marks,
  className = "",
}: {
  type: RecordType;
  marks: readonly number[];
  className?: string;
}) {
  const tone = recordTypes[type];
  return (
    <span className={`flex min-w-0 flex-wrap items-center gap-1.5 ${className}`} aria-hidden>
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

function TypeSwatch({ type }: { type: RecordType }) {
  const tone = recordTypes[type];
  return (
    <span
      aria-hidden
      className="size-2.5 shrink-0 rounded-[3px] border"
      style={{ backgroundColor: tone.fill, borderColor: tone.border }}
    />
  );
}

function RecordKey() {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Information types">
      {(Object.keys(recordTypes) as RecordType[]).map((type) => (
        <li
          key={type}
          className="flex items-center gap-2 font-sans text-[13px] leading-none text-black/75"
        >
          <TypeSwatch type={type} />
          {recordTypes[type].label}
        </li>
      ))}
    </ul>
  );
}

export function VehrSourceOrientedPanel() {
  const { source } = vehrProductVisionSection;

  return (
    <div className="flex min-w-0 flex-col">
      <RecordKey />

      <h3 className={`${frxSectionTitleClass} mt-5 md:mt-6`}>{source.title}</h3>
      <p className={`${frxSectionBodyClass} mt-1`}>{source.subtitle}</p>
      <ul className="mt-4 flex list-none flex-col gap-2.5 p-0">
        {sourceLaneOrder.map((type) => (
          <li
            key={type}
            className="rounded-[12px] border border-black/10 bg-[#F7F6F3] px-3 py-3"
          >
            <p className="font-sans text-[14px] font-medium leading-none text-black">
              {recordTypes[type].label}
            </p>
            <div className="mt-2.5">
              <DataMarks type={type} marks={recordMarks[type].map((mark) => mark.width)} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function VehrProblemOrientedPanel() {
  const { problem } = vehrProductVisionSection;

  return (
    <div className="flex min-w-0 flex-col">
      <RecordKey />
      <h3 className={`${frxSectionTitleClass} mt-5 md:mt-6`}>{problem.title}</h3>
      <p className={`${frxSectionBodyClass} mt-1`}>{problem.subtitle}</p>
      <ul className="mt-4 flex list-none flex-col gap-3 p-0">
        {clinicalProblems.map((clinicalProblem) => (
          <li
            key={clinicalProblem.id}
            className="rounded-[12px] border px-3 py-3"
            style={{
              backgroundColor: "#F3F8FC",
              borderColor: "#C5DCEC",
            }}
          >
            <p className="flex items-center gap-2 font-sans text-[14px] font-medium leading-none text-black">
              <DataMarks
                type="diagnoses"
                className="shrink-0"
                marks={recordMarks.diagnoses
                  .filter((mark) => mark.problem === clinicalProblem.id)
                  .map((mark) => mark.width)}
              />
              {clinicalProblem.name}
            </p>
            <ul className="mt-3 flex list-none flex-col gap-2 p-0">
              {groupedRecordTypes.map((type) => (
                <li
                  key={`${clinicalProblem.id}-${type}`}
                  className="grid grid-cols-[6.75rem_minmax(0,1fr)] items-center gap-2"
                >
                  <span className="font-sans text-[13px] font-medium leading-none text-black/70">
                    {recordTypes[type].label}
                  </span>
                  <DataMarks
                    type={type}
                    marks={recordMarks[type]
                      .filter((mark) => mark.problem === clinicalProblem.id)
                      .map((mark) => mark.width)}
                  />
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p className={`${columnCaptionClass} mt-4`}>{problem.caption}</p>
    </div>
  );
}

export default function VehrProductVisionSection() {
  return (
    <section
      id="vehr-nav-vision"
      data-vehr-case-study-section=""
      className={`${frxSectionGapClass} ${vehrNavScrollMtClass}`}
      aria-labelledby="vehr-vision-heading"
    >
      <p className={frxMetaEyebrowClass}>{vehrProductVisionSection.eyebrow}</p>
      <div className={`${frxSplitRowGridClass} mt-6`}>
        <div className={frxSectionIntroStackClass}>
          <h2 id="vehr-vision-heading" className={frxStrategyHeadlineClass}>
            {vehrProductVisionSection.title}
          </h2>
          {vehrProductVisionSection.paragraphs.map((paragraph) => (
            <p key={paragraph} className={frxSectionBodyClass}>
              {paragraph}
            </p>
          ))}
        </div>
        <figure className="min-w-0">
          <div className={vehrDiagramCardClass}>
            <VehrProblemOrientedPanel />
          </div>
          <figcaption className={`${columnCaptionClass} mt-3`}>
            {vehrProductVisionSection.comparisonCaption}
          </figcaption>
        </figure>
        <ZoomLightboxGroup id="vehr-iteration">
          {vehrTimelineStages.map((stage) => (
            <VehrExplorationStage
              key={stage.id}
              stage={stage}
              className="grid min-w-0 grid-cols-1 items-start gap-6 md:col-span-2 md:grid-cols-subgrid"
            />
          ))}
        </ZoomLightboxGroup>
      </div>
    </section>
  );
}
