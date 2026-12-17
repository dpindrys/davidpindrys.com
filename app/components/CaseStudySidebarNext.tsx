"use client";

import Link from "next/link";

import { instantScrollToTop } from "../lib/instantScrollToTop";
import { companyNameClass } from "../lib/pageStyles";
import { DELL_CASE_STUDY_MODAL_SUBTITLE, DELL_CASE_STUDY_MODAL_TITLE } from "../case-studies/dell-childrens/dellCaseStudyNav";
import { FRX_CASE_STUDY_MODAL_SUBTITLE, FRX_CASE_STUDY_MODAL_TITLE } from "../case-studies/frx/frxCaseStudyNav";
import { VEHR_CASE_STUDY_MODAL_SUBTITLE, VEHR_CASE_STUDY_MODAL_TITLE } from "../case-studies/visual-ehr/vehrCaseStudyNav";
import { VINYL_CASE_STUDY_MODAL_SUBTITLE, VINYL_CASE_STUDY_MODAL_TITLE } from "../case-studies/vinyl/vinylCaseStudyNav";

/** Homepage selected-work order. The last study links back to the first. */
const CASE_STUDY_ORDER = [
  {
    href: "/case-studies/frx",
    title: FRX_CASE_STUDY_MODAL_TITLE,
    subtitle: FRX_CASE_STUDY_MODAL_SUBTITLE,
  },
  {
    href: "/case-studies/visual-ehr",
    title: VEHR_CASE_STUDY_MODAL_TITLE,
    subtitle: VEHR_CASE_STUDY_MODAL_SUBTITLE,
  },
  {
    href: "/case-studies/dell-childrens",
    title: DELL_CASE_STUDY_MODAL_TITLE,
    subtitle: DELL_CASE_STUDY_MODAL_SUBTITLE,
  },
  {
    href: "/case-studies/vinyl",
    title: VINYL_CASE_STUDY_MODAL_TITLE,
    subtitle: VINYL_CASE_STUDY_MODAL_SUBTITLE,
  },
] as const;

export type CaseStudySidebarPath = (typeof CASE_STUDY_ORDER)[number]["href"];

const sidebarLinkRowClass =
  "flex w-full items-center gap-2 border-y border-black/10 px-3 py-2.5 font-sans text-[14px] font-medium leading-snug tracking-[-0.01em] text-black/70";

function SidebarArrow({ direction }: { direction: "left" | "right" }) {
  const pointsLeft = direction === "left";
  return (
    <svg
      width="16"
      height="12"
      viewBox="0 0 16 12"
      fill="none"
      aria-hidden
      className={`block shrink-0 motion-safe:transition-transform motion-safe:duration-150 ${
        pointsLeft
          ? "motion-safe:group-hover:-translate-x-0.5"
          : "motion-safe:group-hover:translate-x-0.5"
      }`}
    >
      <path
        d={pointsLeft ? "M15 6H2.5M6.5 1.5 1.5 6l5 4.5" : "M1 6h12.5m-4-4.5 5 4.5-5 4.5"}
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function CaseStudySidebarNext({
  currentPath,
}: {
  currentPath: CaseStudySidebarPath;
}) {
  const index = CASE_STUDY_ORDER.findIndex((study) => study.href === currentPath);
  const next = CASE_STUDY_ORDER[(index + 1) % CASE_STUDY_ORDER.length]!;

  return (
    <Link
      href={next.href}
      onClick={instantScrollToTop}
      className="group sticky bottom-0 z-10 flex w-full shrink-0 flex-col bg-[#F4F2EE] outline-none transition-colors hover:bg-[#EAE8E4] focus-visible:ring-2 focus-visible:ring-black/25 focus-visible:ring-inset"
    >
      <span className={`${sidebarLinkRowClass} group-hover:text-black`}>
        Next up
        <SidebarArrow direction="right" />
      </span>
      <div className="px-3 py-3">
        <p className={companyNameClass}>{next.title}</p>
        <p className="mt-1 font-sans text-[15px] leading-[1.4] text-black/70 md:text-[16px]">
          {next.subtitle}
        </p>
      </div>
    </Link>
  );
}
