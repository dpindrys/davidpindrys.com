"use client";

import { useId, useRef } from "react";

import SidebarPrototypeLink from "../../components/SidebarPrototypeLink";
import { vinylPrototypeSection } from "./vinylBelowHeroData";
import CaseStudyHeroVideo from "../../components/CaseStudyHeroVideo";
import CaseStudyMobileStickyChrome from "../../components/CaseStudyMobileStickyChrome";
import CaseStudySidebarNext from "../../components/CaseStudySidebarNext";
import { useNarratedDemoPlayback } from "../../hooks/useNarratedDemoPlayback";
import { vinylDemoCaptions } from "../../lib/prototypes";
import { instantScrollToTop } from "../../lib/instantScrollToTop";
import { companyNameClass } from "../../lib/pageStyles";
import VinylCaseStudyBody from "./VinylCaseStudyBody";
import {
  VINYL_CASE_STUDY_MODAL_SUBTITLE,
  VINYL_CASE_STUDY_MODAL_TITLE,
} from "./vinylCaseStudyNav";

const VINYL_HERO_VIDEO_SRC = "/videos/vinyl.mp4";
const VINYL_HERO_POSTER = "/images/vinyl/hero.png";
const VINYL_HERO_BG = "/images/vinyl/bg.png";

/**
 * Full-viewport Vinyl case study: sticky sidebar + scrollspy, hero video with
 * caption bar. Site Header is suppressed on this route to avoid double nav.
 */
export default function VinylCaseStudyView() {
  const titleId = useId();
  const heroCaptionRef = useRef<HTMLElement>(null);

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
    captions: vinylDemoCaptions,
    keyboardEnabled: true,
    resetKey: "vinyl-case-study-page",
    onPlayIntent: instantScrollToTop,
    pauseWhenOffscreenRef: heroCaptionRef,
    autoplay: true,
  });

  return (
    <main
      id="main-content"
      className="min-h-dvh bg-[#F4F2EE] md:flex md:flex-col"
      aria-labelledby={titleId}
      aria-describedby={hasCaptions ? captionsId : undefined}
    >
      {hasCaptions && captions ? (
        <p id={captionsId} className="sr-only" aria-live="polite">
          {captions[activeCueIndex]?.text ?? ""}
        </p>
      ) : null}

      <CaseStudyMobileStickyChrome
        videoShortcuts
        title={VINYL_CASE_STUDY_MODAL_TITLE}
        subtitle={VINYL_CASE_STUDY_MODAL_SUBTITLE}
      >
        <header data-scroll-section
          ref={heroCaptionRef}
          className="flex min-h-0 flex-1 flex-col border-b border-black/10"
        >
          <h1 id={titleId} className="sr-only">
            {VINYL_CASE_STUDY_MODAL_TITLE}
          </h1>
          <div
            className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-cover bg-center px-4 pt-14 pb-4 md:px-0"
            style={{ backgroundImage: `url(${VINYL_HERO_BG})` }}
          >
            <div className="relative flex w-full max-w-[1480px] items-center justify-center">
              <div className="relative w-fit max-w-full overflow-hidden rounded-[12px] shadow-[0_24px_60px_-20px_rgba(15,40,80,0.35)]">
                <CaseStudyHeroVideo
                  videoRef={videoRef}
                  src={VINYL_HERO_VIDEO_SRC}
                  poster={VINYL_HERO_POSTER}
                  label="Vinyl Health overview for Sarah Chen"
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
            <div className="relative grid min-h-[68px] shrink-0 items-center bg-[#F4F2EE] px-4 py-3">
              <p className="text-center text-base font-bold">{captions[activeCueIndex].text}</p>
            </div>
          )}
        </header>
      </CaseStudyMobileStickyChrome>

      <div className="mx-auto flex w-full min-w-0 max-w-[1480px] md:flex-1">
        <div className="hidden w-[min(248px,28vw)] shrink-0 flex-col border-r border-black/10 md:flex">
          <aside
            className="sticky top-0 z-10 flex max-h-dvh shrink-0 flex-col overflow-y-auto bg-[#F4F2EE]"
            aria-label="Case study sections"
          >
            <div>
              <div className="min-w-0 border-b border-black/10 pr-3 pl-1 pt-3 pb-4">
                <p className={companyNameClass}>{VINYL_CASE_STUDY_MODAL_TITLE}</p>
                <p className="mt-1 font-sans text-[15px] leading-[1.4] text-black/70 md:text-[16px]">
                  {VINYL_CASE_STUDY_MODAL_SUBTITLE}
                </p>
              </div>
            </div>
            <div className="px-2 py-3">
              <SidebarPrototypeLink href={vinylPrototypeSection.href} />
            </div>
          </aside>
          <div className="flex flex-1 flex-col justify-end">
            <CaseStudySidebarNext currentPath="/case-studies/vinyl" />
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <div className="w-full px-4 pt-4 pb-6 md:pb-8">
            <VinylCaseStudyBody />
          </div>
        </div>
      </div>
    </main>
  );
}
