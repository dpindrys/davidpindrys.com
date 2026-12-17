"use client";

import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import {
  frxMetaEyebrowClass,
  frxSectionBodyClass,
  frxSectionTitleClass,
  frxStrategyHeadlineClass,
} from "./frxCaseStudyTypography";

/** Same hues as the Fresenius object map, lightened to the pale prescription blue. */
const objectBlueLight = "#D4EEFF";
const attributeYellowLight = "#FFF0C2";
const relationshipPinkLight = "#FFD1D4";
const ctaGreenLight = "#CEF3DA";

const oouxSections = [
  { id: "context", label: "Where OOUX fits" },
  { id: "structure", label: "Objects and relationships" },
  { id: "details", label: "Attributes and calls to action" },
] as const;

const vehrSections = [
  ...oouxSections,
  { id: "interface", label: "Bringing the object model to life" },
] as const;

function sectionIndex(step: number, total: number) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(step)} / ${pad(total)}`;
}

function Icon({ children, className = "size-6" }: { children: ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`${className} shrink-0`}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

function PeopleIcon() {
  return (
    <Icon>
      <circle cx="8" cy="8" r="2.4" />
      <circle cx="16.2" cy="9" r="2" />
      <path d="M3.5 18.5a4.6 4.6 0 0 1 9 0" />
      <path d="M13.2 18.5a3.6 3.6 0 0 1 7 0" />
    </Icon>
  );
}

function RouteIcon() {
  return (
    <Icon>
      <circle cx="6.5" cy="16.5" r="2" />
      <circle cx="17" cy="7" r="2" />
      <path d="M8.4 15.2C10 12 12.2 10 15.2 8.6" />
    </Icon>
  );
}

function NodesIcon() {
  return (
    <Icon>
      <circle cx="6" cy="12" r="2" />
      <circle cx="17" cy="6.5" r="2" />
      <circle cx="17" cy="17.5" r="2" />
      <path d="m8 11 7-3.2" />
      <path d="m8 13 7 3.2" />
    </Icon>
  );
}

function MonitorIcon() {
  return (
    <Icon>
      <rect x="3.5" y="4.5" width="17" height="11" rx="1.5" />
      <path d="M8 19.5h8" />
      <path d="M12 15.5v4" />
    </Icon>
  );
}

function ListIcon() {
  return (
    <Icon>
      <path d="M9 7h11" />
      <path d="M9 12h11" />
      <path d="M9 17h11" />
      <circle cx="5" cy="7" r="1" fill="currentColor" stroke="none" />
      <circle cx="5" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="5" cy="17" r="1" fill="currentColor" stroke="none" />
    </Icon>
  );
}

function PersonIcon({ className = "size-5" }: { className?: string }) {
  return (
    <Icon className={className}>
      <circle cx="12" cy="8" r="3" />
      <path d="M6.2 19.2a5.8 5.8 0 0 1 11.6 0" />
    </Icon>
  );
}

function DocIcon({ className = "size-5" }: { className?: string }) {
  return (
    <Icon className={className}>
      <path d="M7 4.5h6.5L17.5 8.5V19a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 19V6A1.5 1.5 0 0 1 7 4.5z" />
      <path d="M13.5 4.8V8.5H17" />
      <path d="M8.5 12.5h6" />
      <path d="M8.5 16h4" />
    </Icon>
  );
}

function RefreshIcon({ className = "size-5" }: { className?: string }) {
  return (
    <Icon className={className}>
      <path d="M16.8 8.2A6.2 6.2 0 0 0 7.2 7" />
      <path d="M7.2 4.6v3.1h3.1" />
      <path d="M7.2 15.8A6.2 6.2 0 0 0 16.8 17" />
      <path d="M16.8 19.4v-3.1h-3.1" />
    </Icon>
  );
}

function PharmacyIcon({ className = "size-5" }: { className?: string }) {
  return (
    <Icon className={className}>
      <path d="M4 10.5 12 4.5l8 6" />
      <path d="M6.5 9.8V19h11V9.8" />
      <path d="M12 12.5v4.5" />
      <path d="M9.8 14.7h4.4" />
    </Icon>
  );
}

function PointerIcon() {
  return (
    <Icon>
      <path d="M8 4.5v11.2l2.4-2.1 1.7 4.3 1.8-.7-1.7-4.2H16z" />
    </Icon>
  );
}

function TargetIcon() {
  return (
    <Icon>
      <circle cx="12" cy="12" r="7.5" />
      <circle cx="12" cy="12" r="3.5" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
    </Icon>
  );
}

function SectionKicker({ index, label }: { index: string; label: string }) {
  return (
    <p className={`${frxMetaEyebrowClass} flex items-center gap-3`}>
      <span>{index}</span>
      <span className="text-black/45">{label}</span>
    </p>
  );
}

function Benefit({ children }: { children: ReactNode }) {
  return (
    <div className="flex shrink-0 items-start gap-3 border-y border-black/15 bg-[#D4EEFF] px-5 py-3 md:px-6 md:py-4">
      <span className="mt-0.5">
        <TargetIcon />
      </span>
      <p className={frxSectionBodyClass}>{children}</p>
    </div>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-5"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {direction === "left" ? <path d="M14 6 8 12l6 6" /> : <path d="M10 6l6 6-6 6" />}
    </svg>
  );
}

function Noun({ children, color }: { children: ReactNode; color: string }) {
  return (
    <mark className="rounded-full px-1.5 text-black" style={{ backgroundColor: color }}>
      {children}
    </mark>
  );
}

function ObjectChip({ children, color }: { children: ReactNode; color: string }) {
  return (
    <span
      className="inline-flex items-center self-stretch rounded-[10px] border border-black/10 px-3 font-sans text-[16px] font-medium leading-none text-black md:text-[17px]"
      style={{ backgroundColor: color }}
    >
      {children}
    </span>
  );
}

function ContextSection({ total = 3 }: { total?: number }) {
  const steps = [
    {
      title: "Research & discovery",
      body: "Understand people, needs and workflows",
      icon: <PeopleIcon />,
    },
    {
      title: "Journey maps & service blueprints",
      body: "Understand processes, friction and dependencies",
      icon: <RouteIcon />,
    },
    {
      title: "Interaction & interface design",
      body: "Translate the structure into usable experiences",
      icon: <MonitorIcon />,
    },
  ];

  return (
    <div>
      <SectionKicker index={sectionIndex(1, total)} label="The context" />
      <h2 className={`${frxStrategyHeadlineClass} mt-3`}>Where OOUX fits</h2>
      <p className={`${frxSectionBodyClass} mt-3 max-w-3xl`}>
        Object-Oriented UX organizes digital experiences around meaningful objects rather than individual screens or task flows.
      </p>
      <div className="mt-6 overflow-hidden rounded-[12px] border border-black/15 bg-white">
        {steps.slice(0, 2).map((step) => (
          <div key={step.title} className="flex items-start gap-3 border-b border-black/10 px-3 py-3 md:px-4">
            <span className="mt-0.5">{step.icon}</span>
            <div>
              <h3 className={frxSectionTitleClass}>{step.title}</h3>
              <p className={`${frxSectionBodyClass} mt-1`}>{step.body}</p>
            </div>
          </div>
        ))}
        <div className="flex flex-col gap-3 border-b border-black/10 bg-white px-3 py-3 md:px-4 min-[860px]:flex-row min-[860px]:items-stretch min-[860px]:justify-between">
          <div className="flex min-w-0 items-start gap-3">
            <span className="mt-0.5">
              <NodesIcon />
            </span>
            <div className="min-w-0">
              <h3 className={frxSectionTitleClass}>Object-Oriented UX (OOUX)</h3>
              <p className={`${frxSectionBodyClass} mt-1`}>Define the conceptual structure of the system</p>
            </div>
          </div>
          <div className="flex flex-wrap content-stretch items-stretch gap-2 self-stretch min-[860px]:max-w-[28rem] min-[860px]:justify-end">
            <ObjectChip color={objectBlueLight}>Objects</ObjectChip>
            <ObjectChip color={relationshipPinkLight}>Relationships</ObjectChip>
            <ObjectChip color={ctaGreenLight}>CTAs</ObjectChip>
            <ObjectChip color={attributeYellowLight}>Attributes</ObjectChip>
          </div>
        </div>
        <div className="flex items-start gap-3 px-3 py-3 md:px-4">
          <span className="mt-0.5">{steps[2].icon}</span>
          <div>
            <h3 className={frxSectionTitleClass}>{steps[2].title}</h3>
            <p className={`${frxSectionBodyClass} mt-1`}>{steps[2].body}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NounRow({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <li
      className="flex items-center gap-2.5 rounded-full px-3 py-2 font-sans text-[16px] font-medium leading-none text-black md:text-[17px]"
      style={{ backgroundColor: objectBlueLight }}
    >
      <span className="text-[#1A6F86]">{icon}</span>
      {children}
    </li>
  );
}

function RelCard({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <div
      className="flex items-center gap-2.5 rounded-[12px] border border-[#B7D7EA] px-3 py-2.5 font-sans text-[16px] font-medium leading-none text-black md:text-[17px]"
      style={{ backgroundColor: objectBlueLight }}
    >
      <span className="text-[#1A6F86]">{icon}</span>
      {children}
    </div>
  );
}

function RelLabel({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-w-0 items-center gap-2 px-1">
      <span className="h-px min-w-2 flex-1 bg-black/30" />
      <span className="shrink-0 font-sans text-[14px] font-medium leading-none text-black md:text-[15px]">
        {children}
      </span>
      <span className="h-px min-w-2 flex-1 bg-black/30" />
    </div>
  );
}

function StructureSection({ total = 3 }: { total?: number }) {
  return (
    <div>
      <SectionKicker index={sectionIndex(2, total)} label="The structure" />
      <h2 className={`${frxStrategyHeadlineClass} mt-3`}>Identifying objects & relationships</h2>
      <p className={`${frxSectionBodyClass} mt-3 max-w-3xl`}>
        Noun foraging extracts potential objects from research, interviews, and documentation, then maps how they relate to one another.
      </p>

      <div className="mt-6 rounded-[12px] border border-black/15 bg-white px-3 py-3 md:px-4">
        <h3 className={frxSectionTitleClass}>Example research statement</h3>
        <p className={`${frxSectionBodyClass} mt-2`}>
          The <Noun color={objectBlueLight}>nurse</Noun> reviews the{" "}
          <Noun color={objectBlueLight}>patient’s</Noun>{" "}
          <Noun color={objectBlueLight}>prescription</Noun> before submitting a{" "}
          <Noun color={objectBlueLight}>refill request</Noun> to the{" "}
          <Noun color={objectBlueLight}>pharmacy</Noun>.
        </p>
      </div>

      <div className="mt-4 grid items-stretch gap-4 min-[860px]:grid-cols-[minmax(13.5rem,16.5rem)_minmax(0,1fr)]">
        <article className="flex flex-col rounded-[12px] border border-black/15 bg-white p-3 md:p-4">
          <h3 className={frxSectionTitleClass}>Noun foraging</h3>
          <p className={`${frxSectionBodyClass} mt-1`}>Identify objects.</p>
          <ul className="mt-3 flex flex-col gap-2">
            <NounRow icon={<PersonIcon />}>Nurse</NounRow>
            <NounRow icon={<PersonIcon />}>Patient</NounRow>
            <NounRow icon={<DocIcon />}>Prescription</NounRow>
            <NounRow icon={<RefreshIcon />}>Refill request</NounRow>
            <NounRow icon={<PharmacyIcon />}>Pharmacy</NounRow>
          </ul>
        </article>

        <article className="flex flex-col rounded-[12px] border border-black/15 bg-white p-3 md:p-4">
          <h3 className={frxSectionTitleClass}>Map relationships and cardinality</h3>
          <p className={`${frxSectionBodyClass} mt-1`}>Identify relationships between objects.</p>
          <div className="mt-4 grid flex-1 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)_auto] items-center gap-x-2">
            <RelCard icon={<PersonIcon />}>Patient</RelCard>
            <RelLabel>1 — has — N</RelLabel>
            <RelCard icon={<DocIcon />}>Prescription</RelCard>

            <span />
            <span />
            <div className="flex h-full min-h-8 justify-center self-stretch py-2">
              <div className="flex h-full flex-col items-center gap-2 text-center">
                <span className="w-px min-h-2 flex-1 bg-black/30" />
                <span className="font-sans text-[14px] font-medium leading-tight text-black md:text-[15px]">
                  1
                  <br />
                  has
                  <br />
                  N
                </span>
                <span className="w-px min-h-2 flex-1 bg-black/30" />
              </div>
            </div>

            <RelCard icon={<PharmacyIcon />}>Pharmacy</RelCard>
            <RelLabel>1 — receives — N</RelLabel>
            <RelCard icon={<RefreshIcon />}>Refill request</RelCard>
          </div>
        </article>
      </div>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-black/10 py-2 last:border-b-0">
      <dt className={frxSectionBodyClass}>{label}</dt>
      <dd className="font-sans text-[16px] font-medium leading-[1.5] text-black md:text-[17px]">{value}</dd>
    </div>
  );
}

function VehrDetailsSection() {
  return (
    <div>
      <SectionKicker index={sectionIndex(3, 4)} label="The details" />
      <h2 className={`${frxStrategyHeadlineClass} mt-3`}>Defining attributes & calls to action</h2>
      <p className={`${frxSectionBodyClass} mt-3 max-w-3xl`}>
        Once objects and their relationships are established, we define what clinicians need to know and what they need to do.
      </p>

      <article className="mt-6 flex flex-col rounded-[12px] border border-black/15 bg-white p-3 md:p-4">
        <h3 className={`${frxMetaEyebrowClass} flex items-center gap-2`}>
          <DocIcon className="size-6" />
          The diagnosis object
        </h3>
        <p className={`${frxSectionBodyClass} mt-1`}>Defining its properties and behaviors</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-[12px] border border-black/15 p-3" style={{ backgroundColor: attributeYellowLight }}>
            <h4 className={`${frxSectionTitleClass} flex items-center gap-2`}>
              <ListIcon />
              Attributes
            </h4>
            <p className={`${frxSectionBodyClass} mt-1`}>What information defines it?</p>
            <ul className={`${frxSectionBodyClass} mt-2 list-disc space-y-1 pl-5 text-black`}>
              <li>Diagnosis name</li>
              <li>Onset date</li>
              <li>Clinical status</li>
              <li>Date documented</li>
            </ul>
          </div>
          <div className="rounded-[12px] border border-black/15 p-3" style={{ backgroundColor: ctaGreenLight }}>
            <h4 className={`${frxSectionTitleClass} flex items-center gap-2`}>
              <PointerIcon />
              Calls to action
            </h4>
            <p className={`${frxSectionBodyClass} mt-1`}>What can clinicians do with it?</p>
            <ul className={`${frxSectionBodyClass} mt-2 list-disc space-y-1 pl-5 text-black`}>
              <li>Review diagnosis details</li>
              <li>View source documentation</li>
              <li>Explore related clinical history</li>
              <li>Reconcile diagnosis</li>
            </ul>
          </div>
        </div>
      </article>
    </div>
  );
}

const timelineTeal = "#1498A6";
const timelineBand = "#F3F4F6";

/** 2021 sits near the left of the plot and 2026 near the right. */
function timelineX(year: number) {
  return 4 + ((year - 2021) / 5) * 92;
}

function VehrInterfaceSection() {
  const mark = timelineX(2024);
  const years = [2021, 2022, 2023, 2024, 2025, 2026];

  return (
    <div>
      <SectionKicker index={sectionIndex(4, 4)} label="The interface" />
      <h2 className={`${frxStrategyHeadlineClass} mt-3`}>Bringing the object model to life</h2>
      <p className={`${frxSectionBodyClass} mt-3 max-w-3xl`}>
        These requirements inform how clinical objects are represented, explored, and connected within a shared timeline.
      </p>
      <div className="mt-6 overflow-hidden rounded-[12px] border border-black/15 bg-white">
        <div className="relative grid grid-cols-[minmax(0,1fr)_10.75rem] py-3 pl-3">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[calc(0.75rem+1.75rem)] top-3 z-10 w-px -translate-x-1/2 border-l border-dashed"
            style={{
              borderColor: timelineTeal,
              left: `calc(0.75rem + (100% - 0.75rem - 10.75rem) * ${mark / 100})`,
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[calc(0.75rem+1.75rem)] top-3 z-10 w-[3px] bg-black"
            style={{ right: "10.75rem" }}
          />

          <div className="h-8" style={{ backgroundColor: timelineBand }} />
          <div className="flex h-8 items-center pl-3 font-sans text-[15px] font-semibold leading-none text-black" style={{ backgroundColor: timelineBand }}>
            Diagnoses
          </div>

          <div className="relative h-9 bg-white">
            <span
              aria-hidden="true"
              className="absolute top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-black"
              style={{ left: "10%", width: "72%" }}
            />
          </div>
          <div className="flex h-9 items-center bg-white pl-3 font-sans text-[14px] leading-none text-black">
            Type 2 Diabetes
          </div>

          <div className="relative h-9 bg-white">
            <span
              aria-hidden="true"
              className="absolute top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-black"
              style={{ left: "24%", width: "70%" }}
            />
            {[24, mark, 94].map((left) => (
              <span
                key={left}
                aria-hidden="true"
                className={`absolute top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-black bg-white ${left === mark ? "size-3.5" : "size-2.5"}`}
                style={{ left: `${left}%` }}
              />
            ))}
          </div>
          <div className="flex h-9 items-center bg-white pl-3 font-sans text-[14px] leading-none text-black">
            Hypertension
          </div>

          <div className="h-1.5" />
          <div className="h-1.5" />

          <div className="relative h-12" style={{ backgroundColor: timelineBand }}>
            <span
              className="absolute top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 rounded-md bg-[#4EBFEE] px-2.5 py-1 font-sans text-[13px] font-medium leading-none text-white"
              style={{ left: "26%" }}
            >
              PCP
            </span>
            <span
              className="absolute top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 rounded-md bg-[#F08A88] px-2.5 py-1 font-sans text-[13px] font-medium leading-none text-white"
              style={{ left: `${mark}%` }}
            >
              ER
            </span>
            <span
              className="absolute top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 rounded-md bg-[#4EBFEE] px-2.5 py-1 font-sans text-[13px] font-medium leading-none text-white"
              style={{ left: "78%" }}
            >
              PCP
            </span>
          </div>
          <div className="flex h-12 items-center pl-3 font-sans text-[15px] font-semibold leading-none text-black" style={{ backgroundColor: timelineBand }}>
            Encounters
          </div>

          <div className="h-1.5" />
          <div className="h-1.5" />

          <div className="h-8" style={{ backgroundColor: timelineBand }} />
          <div className="flex h-8 items-center pl-3 font-sans text-[15px] font-semibold leading-none text-black" style={{ backgroundColor: timelineBand }}>
            Medications
          </div>

          <div className="relative h-9 bg-white">
            <span
              aria-hidden="true"
              className="absolute top-1/2 z-20 h-2 -translate-y-1/2 rounded-full bg-black"
              style={{ left: `${mark}%`, width: `${94 - mark}%` }}
            />
          </div>
          <div className="flex h-9 items-center bg-white pl-3 font-sans text-[14px] leading-none text-black">
            Lisinopril
          </div>

          <div className="relative h-9 bg-white">
            <span
              aria-hidden="true"
              className="absolute top-1/2 z-20 h-2 -translate-y-1/2 rounded-full bg-black"
              style={{ left: "16%", width: "68%" }}
            />
          </div>
          <div className="flex h-9 items-center bg-white pl-3 font-sans text-[14px] leading-none text-black">
            Metformin
          </div>

          <div className="relative h-7">
            {years.map((year) => (
              <span
                key={year}
                className="absolute top-1.5 -translate-x-1/2 font-sans text-[13px] text-black/45"
                style={{ left: `${timelineX(year)}%` }}
              >
                {year}
              </span>
            ))}
          </div>
          <div aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

function DetailsSection() {
  return (
    <div>
      <SectionKicker index="03 / 03" label="The details" />
      <h2 className={`${frxStrategyHeadlineClass} mt-3`}>Defining attributes & calls to action</h2>
      <p className={`${frxSectionBodyClass} mt-3 max-w-3xl`}>
        Once meaningful objects and their relationships are understood, we define what users need to know about them and what they need to do.
      </p>

      <div className="mt-6 grid items-stretch gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.8fr)]">
        <article className="flex flex-col rounded-[12px] border border-black/15 bg-white p-3 md:p-4">
          <h3 className={`${frxMetaEyebrowClass} flex items-center gap-2`}>
            <DocIcon className="size-6" />
            The prescription object
          </h3>
          <p className={`${frxSectionBodyClass} mt-1`}>Defining its properties and behaviors</p>
          <div className="mt-4 grid flex-1 gap-3 sm:grid-cols-2">
            <div className="h-full rounded-[12px] border border-black/15 p-3" style={{ backgroundColor: attributeYellowLight }}>
              <h4 className={`${frxSectionTitleClass} flex items-center gap-2`}>
                <ListIcon />
                Attributes
              </h4>
              <p className={`${frxSectionBodyClass} mt-1`}>What information defines it?</p>
              <ul className={`${frxSectionBodyClass} mt-2 list-disc space-y-1 pl-5 text-black`}>
                <li>Prescription ID</li>
                <li>Dosage</li>
                <li>Expiration date</li>
                <li>Refills remaining</li>
                <li>Status</li>
              </ul>
            </div>
            <div className="h-full rounded-[12px] border border-black/15 p-3" style={{ backgroundColor: ctaGreenLight }}>
              <h4 className={`${frxSectionTitleClass} flex items-center gap-2`}>
                <PointerIcon />
                Calls to action
              </h4>
              <p className={`${frxSectionBodyClass} mt-1`}>What can users do with it?</p>
              <ul className={`${frxSectionBodyClass} mt-2 list-disc space-y-1 pl-5 text-black`}>
                <li>Review prescription</li>
                <li>Request refill</li>
                <li>View history</li>
                <li>Contact prescriber</li>
              </ul>
            </div>
          </div>
        </article>

        <article className="flex flex-col rounded-[12px] border border-black/15 bg-white p-3 md:p-4">
          <p className={`${frxMetaEyebrowClass} flex items-center gap-2`}>
            <MonitorIcon />
            Example interface
          </p>
          <p className={`${frxSectionBodyClass} mt-2`}>Translating the object into a UI</p>
          <div className="mt-3 flex flex-1 flex-col rounded-[12px] border border-black/15 p-3 md:p-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className={frxSectionTitleClass}>Medication A</h3>
              <span
                className="rounded-full px-2.5 py-1 font-sans text-[13px] font-medium leading-none text-black"
                style={{ backgroundColor: ctaGreenLight }}
              >
                Active
              </span>
            </div>
            <dl className="mt-2">
              <DetailRow label="Dosage" value="10 mg" />
              <DetailRow label="Refills remaining" value="2" />
              <DetailRow label="Expiration" value="Jun 2027" />
            </dl>
            <div className="mt-auto pt-4">
              <div className="flex justify-center rounded-[10px] bg-[#17808C] px-4 py-3 font-sans text-[16px] font-medium leading-none text-white md:text-[17px]">
                Request refill
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

const oouxBenefits = [
  "Align the system with users’ mental models.",
  "Establish a foundation for contextual navigation.",
  "Translate object requirements into reusable interface patterns.",
] as const;

const vehrBenefits = [
  "Align the system with users’ mental models.",
  "Establish a foundation for contextual navigation.",
  "Define information and interaction requirements.",
  "Reveal clinical relationships without losing temporal context.",
] as const;

function OouxExplainer({ variant = "fresenius" }: { variant?: "fresenius" | "vehr" }) {
  const sections = variant === "vehr" ? vehrSections : oouxSections;
  const benefits = variant === "vehr" ? vehrBenefits : oouxBenefits;
  const [section, setSection] = useState(0);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sectionCount = sections.length;

  const showSection = useCallback((next: number) => {
    setSection((next + sectionCount) % sectionCount);
  }, [sectionCount]);

  useEffect(() => {
    scrollerRef.current?.scrollTo({ top: 0 });
  }, [section]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        showSection(section - 1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        showSection(section + 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [section, showSection]);

  const arrowButtonClass =
    "flex size-8 cursor-pointer items-center justify-center rounded-full text-black outline-none hover:bg-black/5 focus-visible:ring-2 focus-visible:ring-black/25";

  return (
    <div className="flex h-[calc(100dvh-8.75rem)] w-[min(1120px,calc(100vw-1.5rem))] cursor-auto flex-col overflow-hidden rounded-[16px] border border-black/15 bg-[#F4F2EE] text-black sm:w-[min(1120px,calc(100vw-3rem))]">
      <div
        ref={scrollerRef}
        id="ooux-explainer-panel"
        role="tabpanel"
        aria-labelledby={`ooux-section-tab-${sections[section].id}`}
        className="min-h-0 flex-1 overflow-y-auto p-5 md:p-6"
      >
        {section === 0 ? <ContextSection total={sectionCount} /> : null}
        {section === 1 ? <StructureSection total={sectionCount} /> : null}
        {section === 2 ? (
          variant === "vehr" ? <VehrDetailsSection /> : <DetailsSection />
        ) : null}
        {section === 3 ? <VehrInterfaceSection /> : null}
      </div>

      <Benefit>{benefits[section]}</Benefit>

      <div className="flex shrink-0 items-center justify-center gap-1 px-5 py-2 md:px-6">
        <button
          type="button"
          className={arrowButtonClass}
          aria-label="Previous section"
          onClick={() => showSection(section - 1)}
        >
          <Chevron direction="left" />
        </button>
        <div className="flex items-center" role="tablist" aria-label="OOUX explainer sections">
          {sections.map((item, index) => {
            const selected = section === index;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`ooux-section-tab-${item.id}`}
                aria-selected={selected}
                aria-controls="ooux-explainer-panel"
                aria-label={`${item.label}, ${index + 1} of ${sectionCount}`}
                className="flex size-8 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-black/25"
                onClick={() => setSection(index)}
              >
                <span
                  className={`block rounded-full ${selected ? "size-2.5 bg-black" : "size-2 bg-black/30"}`}
                />
              </button>
            );
          })}
        </div>
        <button
          type="button"
          className={arrowButtonClass}
          aria-label="Next section"
          onClick={() => showSection(section + 1)}
        >
          <Chevron direction="right" />
        </button>
      </div>
    </div>
  );
}

/**
 * “Structure before screens” card. The whole card opens the explainer.
 */
export default function OouxExploreCard({
  variant = "fresenius",
}: {
  variant?: "fresenius" | "vehr";
}) {
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="grid w-full cursor-pointer grid-cols-[clamp(3rem,18%,6rem)_minmax(0,1fr)] items-center gap-4 rounded-[12px] border border-black/15 bg-white p-4 text-left transition-colors hover:border-black/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/25 md:p-5"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <span className="relative block w-full overflow-hidden rounded-[10px]" style={{ aspectRatio: "700 / 1070" }}>
          <img
            src="/images/frx/ooux-tiles.png?v=2"
            alt=""
            className="absolute max-w-none"
            style={{ width: "162%", height: "129.63%", left: "-31.43%", top: "-12.15%" }}
          />
        </span>
        <span className="min-w-0">
          <span className={`${frxSectionTitleClass} block`}>Structure before screens</span>
          <span className={`${frxSectionBodyClass} mt-1 block`}>
            Explore how OOUX translates research into objects, relationships and interface requirements.
          </span>
          <span className="mt-2 block font-sans text-[16px] font-medium leading-[1.4] text-[#17808C] md:text-[17px]">
            Explore the methodology →
          </span>
          <span className="mt-1 block font-sans text-[14px] leading-[1.4] text-black/55">
            {variant === "vehr" ? "4 illustrated steps" : "3 illustrated steps"}
          </span>
        </span>
      </button>

      {open
        ? createPortal(
            <div
              className="fixed inset-0 z-[100] flex min-w-0 cursor-zoom-out items-start justify-center overflow-y-auto bg-black/80 px-3 pb-4 pt-14 sm:px-6"
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              onClick={close}
            >
              <button
                type="button"
                className="absolute right-3 top-3 z-[101] cursor-pointer rounded-lg bg-white/15 px-4 py-2 font-sans text-sm font-medium text-white hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 sm:right-6 sm:top-6"
                onClick={(e) => {
                  e.stopPropagation();
                  close();
                }}
              >
                Close
              </button>

              <div onClick={(e) => e.stopPropagation()}>
                <span id={titleId} className="sr-only">
                  Object-Oriented UX explainer
                </span>
                <OouxExplainer variant={variant} />
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
