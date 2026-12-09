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
      className="flex shrink-0 flex-col border-t border-black/10 bg-[#F4F2EE] px-3 py-4 outline-none transition-colors hover:bg-black/[0.04] focus-visible:ring-2 focus-visible:ring-black/25 focus-visible:ring-inset"
    >
      <p className="font-sans text-[13px] font-medium leading-none tracking-[-0.01em] text-black/50">
        Next up
      </p>
      <p className={`${companyNameClass} mt-2`}>{next.title}</p>
      <p className="mt-1 font-sans text-[15px] leading-[1.4] text-black/70 md:text-[16px]">
        {next.subtitle}
      </p>
    </Link>
  );
}
