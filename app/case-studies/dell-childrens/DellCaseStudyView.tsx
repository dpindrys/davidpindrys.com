"use client";

import Link from "next/link";
import { useId, useLayoutEffect } from "react";

import CaseStudyMobileStickyChrome from "../../components/CaseStudyMobileStickyChrome";
import CaseStudySidebarNext from "../../components/CaseStudySidebarNext";
import DchpHeroMedia from "../../components/DchpHeroMedia";
import {
  FloatingColumnsToggle,
  FloatingPlaybackProvider,
} from "../../components/FloatingColumns";
import { companyNameClass, heroToggleClass } from "../../lib/pageStyles";
import DellCaseStudyBody from "./DellCaseStudyBody";
import {
  DELL_CASE_STUDY_MODAL_SUBTITLE,
  DELL_CASE_STUDY_MODAL_TITLE,
} from "./dellCaseStudyNav";

const DELL_HERO_BG = "/images/dellchildrens/hero-bg.png";

const sidebarBackLinkClass =
  "flex w-full items-center gap-2 rounded-none border-y border-black/10 px-3 py-2.5 font-sans text-[14px] font-medium leading-snug tracking-[-0.01em] text-black/70 outline-none transition-colors hover:bg-black/[0.04] hover:text-black focus-visible:ring-2 focus-visible:ring-black/25 focus-visible:ring-inset";

function SidebarBackChevronIcon() {
  return (
    <svg
      width="16"
      height="12"
      viewBox="0 0 16 12"
      fill="none"
      aria-hidden
      className="block shrink-0"
    >
      <path
        d="M15 6H2.5M6.5 1.5 1.5 6l5 4.5"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Full-viewport Dell Children's case study: sticky sidebar + scrollspy, still
 * hero. A narrated walkthrough is not available yet. Site Header is suppressed
 * on this route to avoid double nav.
 */
export default function DellCaseStudyView() {
  const titleId = useId();

  useLayoutEffect(() => {
    window.dispatchEvent(new Event("case-study-hero-ready"));
  }, []);

  return (
    <main
      id="main-content"
      className="min-h-dvh bg-[#F4F2EE]"
      aria-labelledby={titleId}
    >
      <CaseStudyMobileStickyChrome
        title={DELL_CASE_STUDY_MODAL_TITLE}
        subtitle={DELL_CASE_STUDY_MODAL_SUBTITLE}
      >
        <header className="relative border-b border-black/10">
          <h1 id={titleId} className="sr-only">
            {DELL_CASE_STUDY_MODAL_TITLE}
          </h1>
          <FloatingPlaybackProvider>
            <div data-case-study-hero-surface="" className="group/hero relative w-full overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={DELL_HERO_BG}
                alt=""
                draggable={false}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              />
              <div className="relative mx-auto w-full max-w-[1480px] px-4 md:px-0">
                <DchpHeroMedia layout="float" framed={false} />
                <FloatingColumnsToggle className={heroToggleClass} />
              </div>
            </div>
          </FloatingPlaybackProvider>
        </header>
      </CaseStudyMobileStickyChrome>

      <div className="mx-auto flex w-full min-w-0 max-w-[1480px]">
        <div className="hidden w-[min(280px,30vw)] shrink-0 flex-col border-r border-black/10 md:flex">
        <div className="min-h-0 flex-1">
        <aside
          className="sticky top-0 flex max-h-dvh flex-col overflow-y-auto bg-[#F4F2EE]"
          aria-label="Case study sections"
        >
          <div>
            <div className="min-w-0 px-3 py-4">
              <p className={companyNameClass}>{DELL_CASE_STUDY_MODAL_TITLE}</p>
              <p className="mt-1 font-sans text-[15px] leading-[1.4] text-black/70 md:text-[16px]">
                {DELL_CASE_STUDY_MODAL_SUBTITLE}
              </p>
            </div>
            <Link
              href="/#work"
              aria-label="Selected work"
              className={sidebarBackLinkClass}
            >
              <SidebarBackChevronIcon />
              Selected work
            </Link>
          </div>
        </aside>
        </div>
          <CaseStudySidebarNext currentPath="/case-studies/dell-childrens" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="w-full px-4 pt-4 pb-6 md:pb-8">
            <DellCaseStudyBody />
          </div>
        </div>
      </div>
    </main>
  );
}
