"use client";

import Link from "next/link";
import { useId, useRef } from "react";

import CaseStudyHeroVideo from "../../components/CaseStudyHeroVideo";
import CaseStudyMobileStickyChrome from "../../components/CaseStudyMobileStickyChrome";
import CaseStudySidebarNext from "../../components/CaseStudySidebarNext";
import { DemoWalkthroughMobileCaptions } from "../../components/DemoCaptionChrome";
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
const VINYL_PLAYBACK_CLIENT = "Vinyl Health";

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
    hasNarrationAudio,
    narrationMuted,
    toggleNarrationMute,
    captions,
    playing,
    togglePlayback,
    seekToAdjacentCaption,
    seekToCaption,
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
        title={VINYL_CASE_STUDY_MODAL_TITLE}
        subtitle={VINYL_CASE_STUDY_MODAL_SUBTITLE}
      >
        <header
          ref={heroCaptionRef}
          className="flex min-h-0 flex-1 flex-col border-b border-black/10"
        >
          <h1 id={titleId} className="sr-only">
            {VINYL_CASE_STUDY_MODAL_TITLE}
          </h1>
          <div
            className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-cover bg-center px-4 py-4 md:px-0"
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
                  videoHandlers={videoHandlers}
                />
              </div>
            </div>
          </div>

          {hasCaptions && captions ? (
            <DemoWalkthroughMobileCaptions
              captions={captions}
              activeCueIndex={activeCueIndex}
              onSeekToAdjacentCaption={seekToAdjacentCaption}
              onSeekToCaption={seekToCaption}
              playing={playing}
              onTogglePlayback={togglePlayback}
              playbackClient={VINYL_PLAYBACK_CLIENT}
              hasNarrationAudio={hasNarrationAudio}
              narrationMuted={narrationMuted}
              onToggleNarrationMute={toggleNarrationMute}
              showFromMd
              showNavArrows={false}
              flush
              spanShell
              primaryControl="mute"
            />
          ) : null}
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
              <p className={companyNameClass}>{VINYL_CASE_STUDY_MODAL_TITLE}</p>
              <p className="mt-1 font-sans text-[15px] leading-[1.4] text-black/70 md:text-[16px]">
                {VINYL_CASE_STUDY_MODAL_SUBTITLE}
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
          <CaseStudySidebarNext currentPath="/case-studies/vinyl" />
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
