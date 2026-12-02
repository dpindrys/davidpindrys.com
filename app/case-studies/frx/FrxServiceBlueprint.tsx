import { frxNavScrollMtClass } from "./frxCaseStudyNav";
import {
  frxBlueprintLanes,
  frxBlueprintSection,
  frxBlueprintStages,
} from "./frxBlueprintData";
import {
  frxMetaEyebrowClass,
  frxOutlineCardClass,
  frxSectionBodyClass,
  frxSectionGapClass,
  frxSectionIntroStackClass,
  frxStrategyHeadlineClass,
} from "./frxCaseStudyTypography";

const stageLabelClass =
  "font-sans text-[13px] font-semibold leading-snug tracking-[-0.01em] text-black";
const laneLabelClass =
  "font-sans text-[12px] font-medium uppercase tracking-[0.1em] text-black/60";
const cellClass =
  "font-sans text-[14px] leading-[1.45] text-black/80 md:text-[15px]";

/**
 * Stage cell backgrounds: white (lane label) → #D0EAFF (final stage).
 * Steps start after pure white so the wash reads across the row.
 */
const stageCellBackgrounds = [
  "#F5FBFF",
  "#ECF7FF",
  "#E3F2FF",
  "#D9EEFF",
  "#D0EAFF",
] as const;

/** Slightly darker blue dividers between stage columns. */
const stageCellBorder = "#B8D4EA";

/** Breakdowns row: flat warm fill + slightly darker red dividers. */
const breakdownCellBackground = "#FFEEE2";
const breakdownCellBorder = "#E8C8B0";

/** Design opportunities: flat green fill + slightly darker green dividers. */
const opportunityCellBackground = "#E5FFDC";
const opportunityCellBorder = "#B7D9A8";

export default function FrxServiceBlueprint() {
  return (
    <section
      id="frx-nav-blueprint"
      data-frx-case-study-section=""
      className={`${frxSectionGapClass} ${frxNavScrollMtClass}`}
      aria-labelledby="frx-blueprint-heading"
    >
      <p className={frxMetaEyebrowClass}>{frxBlueprintSection.eyebrow}</p>
      <div className={`${frxSectionIntroStackClass} mt-6 max-w-3xl`}>
        <h2 id="frx-blueprint-heading" className={frxStrategyHeadlineClass}>
          {frxBlueprintSection.title}
        </h2>
        <p className={frxSectionBodyClass}>{frxBlueprintSection.lead}</p>
      </div>

      <p className="mt-8 max-w-3xl font-sans text-[14px] leading-[1.45] text-black/65 md:mt-10">
        {frxBlueprintSection.caption}
      </p>
      <div className="mt-3">
        {/* Desktop / tablet: horizontal scroll region keeps lane rows aligned. */}
        <div
          className="hidden overflow-x-auto rounded-[16px] border border-black/30 bg-white md:block"
          role="region"
          aria-label="Current-state refill service blueprint. Scroll horizontally to review all stages."
          tabIndex={0}
        >
          <table className="min-w-[68rem] border-collapse text-left">
            <caption className="sr-only">
              {frxBlueprintSection.caption} Current-state refill workflow across
              five stages and five work lanes. Design opportunities appear in a
              separate row and describe potential improvements only.
            </caption>
            <thead>
              <tr className="border-b border-black/10 bg-white">
                <th
                  scope="col"
                  className="sticky left-0 z-[1] w-44 bg-white px-4 py-3 text-left"
                >
                  <span className="sr-only">Lane</span>
                </th>
                {frxBlueprintStages.map((stage) => (
                  <th
                    key={stage}
                    scope="col"
                    className={`${stageLabelClass} min-w-[12.5rem] border-l border-black/10 bg-white px-4 py-3`}
                  >
                    {stage}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {frxBlueprintLanes.map((lane) => (
                <tr key={lane.id} className="border-b border-black/10">
                  <th
                    scope="row"
                    className={`${laneLabelClass} sticky left-0 z-[1] bg-white px-4 py-4 text-left align-top`}
                  >
                    {lane.label}
                  </th>
                  {lane.cells.map((cell, cellIndex) => {
                    const isBreakdown = lane.id === "breakdowns";
                    const dividerColor = isBreakdown
                      ? breakdownCellBorder
                      : stageCellBorder;
                    return (
                      <td
                        key={`${lane.id}-${cellIndex}`}
                        className={`px-4 py-4 align-top ${cellClass}`}
                        style={{
                          backgroundColor: isBreakdown
                            ? breakdownCellBackground
                            : stageCellBackgrounds[cellIndex],
                          borderLeft: `1px solid ${dividerColor}`,
                        }}
                      >
                        {cell}
                      </td>
                    );
                  })}
                </tr>
              ))}
              <tr>
                <th
                  scope="row"
                  className={`${laneLabelClass} sticky left-0 z-[1] bg-white px-4 py-4 text-left align-top`}
                >
                  Design opportunities
                </th>
                <td colSpan={5} className="p-0 align-top">
                  <div className="grid grid-cols-3">
                    {frxBlueprintSection.opportunities.map((item, index) => (
                      <div
                        key={item}
                        className={`px-4 py-4 ${cellClass}`}
                        style={{
                          backgroundColor: opportunityCellBackground,
                          borderLeft: `1px solid ${opportunityCellBorder}`,
                        }}
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Mobile: stacked stage cards, then opportunities. */}
        <div className="flex flex-col gap-4 md:hidden">
          {frxBlueprintStages.map((stage, stageIndex) => (
            <article
              key={stage}
              className={frxOutlineCardClass}
              style={{ backgroundColor: stageCellBackgrounds[stageIndex] }}
              aria-labelledby={`frx-blueprint-stage-${stageIndex}`}
            >
              <h3
                id={`frx-blueprint-stage-${stageIndex}`}
                className={stageLabelClass}
              >
                {stage}
              </h3>
              <dl className="mt-4 flex flex-col gap-4">
                {frxBlueprintLanes.map((lane) => (
                  <div key={`${stage}-${lane.id}`}>
                    <dt className={laneLabelClass}>{lane.label}</dt>
                    <dd className={`${cellClass} mt-1.5`}>
                      {lane.cells[stageIndex]}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}

          <article
            className={frxOutlineCardClass}
            aria-labelledby="frx-blueprint-opportunities-mobile"
          >
            <h3
              id="frx-blueprint-opportunities-mobile"
              className={stageLabelClass}
            >
              Design opportunities
            </h3>
            <ol className="mt-4 flex list-none flex-col gap-3 p-0">
              {frxBlueprintSection.opportunities.map((item) => (
                <li
                  key={item}
                  className={`rounded-[12px] px-4 py-3 ${cellClass}`}
                  style={{ backgroundColor: opportunityCellBackground }}
                >
                  {item}
                </li>
              ))}
            </ol>
          </article>
        </div>
      </div>
    </section>
  );
}
