import {
  frxMetaEyebrowClass,
  frxOutlineCardClass,
  frxSectionBodyClass,
  frxSectionGapClass,
  frxSectionIntroStackClass,
  frxStrategyHeadlineClass,
} from "../frx/frxCaseStudyTypography";
import { vehrNavScrollMtClass } from "./vehrCaseStudyNav";
import {
  vehrStoryMapLanes,
  vehrStoryMapSection,
  vehrStoryMapStages,
} from "./vehrNarrativeData";

const stageLabelClass =
  "font-sans text-[13px] font-semibold leading-snug tracking-[-0.01em] text-black";
const laneLabelClass =
  "font-sans text-[12px] font-medium uppercase tracking-[0.1em] text-black/60";
const cellClass =
  "font-sans text-[14px] leading-[1.45] text-black/80 md:text-[15px]";

/**
 * Same wash as the FRx blueprint: white-blue on the first stage through
 * #D0EAFF on the last. Four stops along that five-stage ramp.
 */
const stageCellBackgrounds = [
  "#F5FBFF",
  "#E9F5FF",
  "#DCEFFF",
  "#D0EAFF",
] as const;
const stageCellBorder = "#B8D4EA";

const breakdownCellBackground = "#FFEEE2";
const breakdownCellBorder = "#E8C8B0";

const opportunityCellBackground = "#E5FFDC";
const opportunityCellBorder = "#B7D9A8";

function laneColors(
  tone: (typeof vehrStoryMapLanes)[number]["tone"],
  stageIndex: number,
) {
  if (tone === "breakdown") {
    return {
      backgroundColor: breakdownCellBackground,
      borderColor: breakdownCellBorder,
    };
  }
  if (tone === "opportunity") {
    return {
      backgroundColor: opportunityCellBackground,
      borderColor: opportunityCellBorder,
    };
  }
  return {
    backgroundColor: stageCellBackgrounds[stageIndex],
    borderColor: stageCellBorder,
  };
}

/** Two-way link between stages. The map can be revisited in either direction. */
function StageBridge({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none flex h-6 w-6 items-center justify-center rounded-full border border-black/15 bg-white text-black/70 ${className}`}
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path
          d="M5 3.25 2.25 7 5 10.75M9 3.25 11.75 7 9 10.75"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export default function VehrStoryMapSection() {
  return (
    <section
      id="vehr-nav-mapping"
      data-vehr-case-study-section=""
      className={`${frxSectionGapClass} ${vehrNavScrollMtClass}`}
      aria-labelledby="vehr-mapping-heading"
    >
      <p className={frxMetaEyebrowClass}>{vehrStoryMapSection.eyebrow}</p>
      <div className={`${frxSectionIntroStackClass} mt-6 max-w-3xl`}>
        <h2 id="vehr-mapping-heading" className={frxStrategyHeadlineClass}>
          {vehrStoryMapSection.title}
        </h2>
        <p className={frxSectionBodyClass}>{vehrStoryMapSection.lead}</p>
      </div>

      <div className="mt-8 md:mt-10">
        <div
          className="hidden overflow-x-auto rounded-[16px] border border-black/30 bg-white md:block"
          role="region"
          aria-label="Chart-review map. Stages can be revisited in either direction."
          tabIndex={0}
        >
          <table className="w-full min-w-[64rem] border-collapse text-left">
            <caption className="sr-only">
              Chart review across four stages and four lanes. Stages are not a
              fixed sequence; clinicians can move back to an earlier stage.
            </caption>
            <thead>
              <tr className="border-b border-black/10 bg-white">
                <th
                  scope="col"
                  className="sticky left-0 z-[1] w-44 bg-white px-4 py-3 text-left"
                >
                  <span className="sr-only">Lane</span>
                </th>
                {vehrStoryMapStages.map((stage, stageIndex) => (
                  <th
                    key={stage}
                    scope="col"
                    className={`${stageLabelClass} relative min-w-[12.5rem] border-l border-black/10 bg-white px-4 py-3`}
                  >
                    {stageIndex > 0 ? (
                      <StageBridge className="absolute top-1/2 left-0 z-[2] -translate-x-1/2 -translate-y-1/2" />
                    ) : null}
                    {stage}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {vehrStoryMapLanes.map((lane) => (
                  <tr
                    key={lane.id}
                    className="border-b border-black/10 last:border-b-0"
                  >
                    <th
                      scope="row"
                      className={`${laneLabelClass} sticky left-0 z-[1] bg-white px-4 py-4 text-left align-top`}
                    >
                      {lane.label}
                    </th>
                    {lane.cells.map((cell, cellIndex) => {
                      const colors = laneColors(lane.tone, cellIndex);
                      return (
                        <td
                          key={`${lane.id}-${cellIndex}`}
                          className={`border-l px-4 py-4 align-top ${cellClass}`}
                          style={{
                            backgroundColor: colors.backgroundColor,
                            borderLeftColor: colors.borderColor,
                          }}
                        >
                          {cell}
                        </td>
                      );
                    })}
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-3 md:hidden">
          {vehrStoryMapStages.map((stage, stageIndex) => (
            <div key={stage} className="flex flex-col gap-3">
              {stageIndex > 0 ? (
                <div className="flex justify-center">
                  <StageBridge />
                </div>
              ) : null}
              <article
                className={`${frxOutlineCardClass} bg-white`}
                aria-labelledby={`vehr-story-map-stage-${stageIndex}`}
              >
                <h3
                  id={`vehr-story-map-stage-${stageIndex}`}
                  className={stageLabelClass}
                >
                  {stage}
                </h3>
                <dl className="mt-4 flex flex-col gap-3">
                  {vehrStoryMapLanes.map((lane) => {
                    const colors = laneColors(lane.tone, stageIndex);
                    return (
                      <div
                        key={`${stage}-${lane.id}`}
                        className="rounded-[12px] px-3 py-3"
                        style={{ backgroundColor: colors.backgroundColor }}
                      >
                        <dt className={laneLabelClass}>{lane.label}</dt>
                        <dd className={`${cellClass} mt-1.5`}>
                          {lane.cells[stageIndex]}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
