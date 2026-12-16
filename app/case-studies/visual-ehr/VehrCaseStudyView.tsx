"use client";

import { useLayoutEffect, useId, useRef, useState } from "react";

import { useCaseStudySectionNav } from "../../hooks/useCaseStudySectionNav";
import CaseStudyHeroVideo from "../../components/CaseStudyHeroVideo";
import CaseStudyMobileStickyChrome from "../../components/CaseStudyMobileStickyChrome";
import CaseStudySidebarNext from "../../components/CaseStudySidebarNext";
import { buttonOutlineClass } from "../../components/buttonTokens";
import { ZoomLightboxProvider } from "../../components/ZoomLightbox";
import { useNarratedDemoPlayback } from "../../hooks/useNarratedDemoPlayback";
import { vehrDemoCaptions } from "../../lib/vehrDemoCaptions";
import { instantScrollToTop } from "../../lib/instantScrollToTop";
import { companyNameClass } from "../../lib/pageStyles";
import { vehrOutcomesSection } from "./vehrNarrativeData";
import VehrCaseStudyBody from "./VehrCaseStudyBody";
import {
  VEHR_CASE_STUDY_MODAL_SUBTITLE,
  VEHR_CASE_STUDY_MODAL_TITLE,
  vehrCaseStudyNavSections,
} from "./vehrCaseStudyNav";

const VEHR_HERO_VIDEO_SRC = "/videos/vehr/prototype.mp4";
const VEHR_HERO_POSTER = "/images/vehr/hero-poster.jpg";
const VEHR_HERO_BG = "/images/vehr/bg.png";

const navButtonClass =
  "w-full rounded-md px-3 py-2 text-left font-sans text-[14px] font-medium leading-snug tracking-[-0.01em] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-black/25 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F2EE]";

/**
 * Full-viewport Visual EHR case study: sticky sidebar + scrollspy, hero video
 * with flush caption bar. Site Header is suppressed on this route to avoid
 * double nav.
 */
export default function VehrCaseStudyView() {
  const titleId = useId();
  const [captionBar, setCaptionBar] = useState<HTMLDivElement | null>(null);
  const heroCaptionRef = useRef<HTMLElement>(null);
  const { activeNavId, scrollToSection } = useCaseStudySectionNav(vehrCaseStudyNavSections);

  const {
    videoRef,
    captionsId,
    hasCaptions,
    captions,
    playing,
    togglePlayback,
    seekToAdjacentCaption,
    videoHandlers,
    activeCueIndex,
  } = useNarratedDemoPlayback({
    captions: vehrDemoCaptions,
    keyboardEnabled: true,
    resetKey: "vehr-case-study-page",
    onPlayIntent: instantScrollToTop,
    pauseWhenOffscreenRef: heroCaptionRef,
    autoplay: true,
  });

  useLayoutEffect(() => {
    window.dispatchEvent(new Event("case-study-hero-ready"));
  }, []);

  return (
    <ZoomLightboxProvider>
    <main
      id="main-content"
      className="min-h-dvh bg-[#F4F2EE]"
      aria-labelledby={titleId}
      aria-describedby={hasCaptions ? captionsId : undefined}
    >
      {hasCaptions && captions ? (
        <p id={captionsId} className="sr-only" aria-live="polite">
          {captions[activeCueIndex]?.text ?? ""}
        </p>
      ) : null}

      <CaseStudyMobileStickyChrome
        title={VEHR_CASE_STUDY_MODAL_TITLE}
        subtitle={VEHR_CASE_STUDY_MODAL_SUBTITLE}
      >
        <header data-scroll-section
          ref={heroCaptionRef}
          className="flex min-h-0 flex-1 flex-col border-b border-black/10"
        >
          <h1 id={titleId} className="sr-only">
            {VEHR_CASE_STUDY_MODAL_TITLE}
          </h1>
          <div
            className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-cover bg-center px-4 py-4 md:px-0"
            data-case-study-hero-surface=""
            style={{ backgroundImage: `url(${VEHR_HERO_BG})` }}
          >
            <div className="relative flex w-full max-w-[1480px] items-center justify-center">
              <div data-case-study-hero-chart="" className="vehr-hero-entry relative w-fit max-w-full overflow-hidden rounded-[12px] shadow-[0_24px_60px_-20px_rgba(15,40,80,0.35)]">
                <CaseStudyHeroVideo
                  captionBar={captionBar}
                  videoRef={videoRef}
                  src={VEHR_HERO_VIDEO_SRC}
                  poster={VEHR_HERO_POSTER}
                  label="VEHR clinical timeline prototype for Jordan Reyes"
                  playing={playing}
                  onTogglePlayback={togglePlayback}
                  onSeek={seekToAdjacentCaption}
                  canGoBack={activeCueIndex > 0}
                  canGoForward={activeCueIndex < (captions?.length ?? 0) - 1}
                  videoHandlers={videoHandlers}
                />
              </div>
            </div>
          </div>

          {captions?.[activeCueIndex] && (
            <div ref={setCaptionBar} className="relative grid min-h-[68px] shrink-0 items-center bg-[#F4F2EE] px-4 py-3 md:px-40">
              <p className="text-center text-base font-bold">{captions[activeCueIndex].text}</p>
            </div>
          )}
        </header>
      </CaseStudyMobileStickyChrome>

      <div className="mx-auto flex w-full min-w-0 max-w-[1480px]">
        <div className="hidden w-[min(248px,28vw)] shrink-0 flex-col border-r border-black/10 md:flex">
        <div className="min-h-0 flex-1">
        <aside
          className="sticky top-0 flex max-h-dvh flex-col overflow-y-auto bg-[#F4F2EE]"
          aria-label="Case study sections"
        >
          <div>
            <div className="min-w-0 border-b border-black/10 pr-3 pl-1 pt-3 pb-4">
              <p className={companyNameClass}>{VEHR_CASE_STUDY_MODAL_TITLE}</p>
              <p className="mt-1 font-sans text-[15px] leading-[1.4] text-black/70 md:text-[16px]">
                {VEHR_CASE_STUDY_MODAL_SUBTITLE}
              </p>
            </div>
          </div>
          <nav className="relative flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto px-2 py-3">
            <ul className="flex flex-col gap-0.5">
              {vehrCaseStudyNavSections.map(({ id, label }) => {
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
            <a
              href={vehrOutcomesSection.prototypeHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonOutlineClass} mt-2 w-full justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/25 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F2EE]`}
              aria-label="Interactive prototype (opens in new tab)"
            >
              <span>Interactive prototype</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="shrink-0"
                aria-hidden
              >
                <path d="M7 17L17 7M17 7H10M17 7V15" />
              </svg>
            </a>
          </nav>
        </aside>
        </div>
          <CaseStudySidebarNext currentPath="/case-studies/visual-ehr" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="w-full px-4 pt-4 pb-6 md:pb-8 [&_img]:shadow-sm">
            <VehrCaseStudyBody />
          </div>
        </div>
      </div>
    </main>
    </ZoomLightboxProvider>
  );
}
