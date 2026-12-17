"use client";

import { useId, useLayoutEffect } from "react";

import { useCaseStudySectionNav } from "../../hooks/useCaseStudySectionNav";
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
  dellCaseStudyNavSections,
} from "./dellCaseStudyNav";

const navButtonClass =
  "w-full rounded-md px-3 py-2 text-left font-sans text-[14px] font-medium leading-snug tracking-[-0.01em] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-black/25 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F2EE]";

const DELL_HERO_BG = "/images/dellchildrens/hero-bg.png";

/**
 * Full-viewport Dell Children's case study: sticky sidebar + scrollspy, still
 * hero. A narrated walkthrough is not available yet. Site Header is suppressed
 * on this route to avoid double nav.
 */
export default function DellCaseStudyView() {
  const titleId = useId();
  const { activeNavId, scrollToSection } = useCaseStudySectionNav(dellCaseStudyNavSections);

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
        <header data-scroll-section className="relative border-b border-black/10">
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
        <div className="hidden w-[min(248px,28vw)] shrink-0 flex-col border-r border-black/10 md:flex">
          <aside
            className="sticky top-0 z-10 flex max-h-dvh shrink-0 flex-col overflow-y-auto bg-[#F4F2EE]"
            aria-label="Case study sections"
          >
            <div>
              <div className="min-w-0 border-b border-black/10 pr-3 pl-1 pt-3 pb-4">
                <p className={companyNameClass}>{DELL_CASE_STUDY_MODAL_TITLE}</p>
                <p className="mt-1 font-sans text-[15px] leading-[1.4] text-black/70 md:text-[16px]">
                  {DELL_CASE_STUDY_MODAL_SUBTITLE}
                </p>
              </div>
            </div>
            <nav className="relative flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto px-2 py-3">
              <ul className="flex flex-col gap-0.5">
                {dellCaseStudyNavSections.map(({ id, label }) => {
                  const active = activeNavId === id;
                  return (
                    <li key={id}>
                      <button
                        type="button"
                        className={`${navButtonClass} ${
                          active
                            ? "bg-black/[0.08] font-semibold text-black"
                            : "text-black/65 hover:bg-black/[0.04] hover:text-black"
                        }`}
                        data-section-shortcut=""
                        aria-current={active ? "location" : undefined}
                        onClick={() => scrollToSection(id)}
                      >
                        {label}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>
          <div className="flex flex-1 flex-col justify-end">
            <CaseStudySidebarNext currentPath="/case-studies/dell-childrens" />
          </div>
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
