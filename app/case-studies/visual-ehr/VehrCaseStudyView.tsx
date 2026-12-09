"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";

import CaseStudyHeroVideo from "../../components/CaseStudyHeroVideo";
import CaseStudyMobileStickyChrome from "../../components/CaseStudyMobileStickyChrome";
import CaseStudySidebarNext from "../../components/CaseStudySidebarNext";
import { buttonOutlineClass } from "../../components/buttonTokens";
import { DemoWalkthroughMobileCaptions } from "../../components/DemoCaptionChrome";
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
  type VehrCaseStudyNavId,
} from "./vehrCaseStudyNav";

const VEHR_HERO_VIDEO_SRC = "/videos/vehr-zoom-subtly.mp4";
const VEHR_HERO_POSTER = "/images/vehr/hero-poster.jpg";
const VEHR_HERO_BG = "/images/vehr/bg.png";
const VEHR_PLAYBACK_CLIENT = "VEHR Technologies";

const sidebarBackLinkClass =
  "flex w-full items-center gap-2 rounded-none border-y border-black/10 px-3 py-2.5 font-sans text-[14px] font-medium leading-snug tracking-[-0.01em] text-black/70 outline-none transition-colors hover:bg-black/[0.04] hover:text-black focus-visible:ring-2 focus-visible:ring-black/25 focus-visible:ring-inset";

const navButtonClass =
  "w-full rounded-md px-3 py-2 text-left font-sans text-[14px] font-medium leading-snug tracking-[-0.01em] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-black/25 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F2EE]";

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
 * Full-viewport Visual EHR case study: sticky sidebar + scrollspy, hero video
 * with flush caption bar. Site Header is suppressed on this route to avoid
 * double nav.
 */
export default function VehrCaseStudyView() {
  const titleId = useId();
  const heroCaptionRef = useRef<HTMLElement>(null);
  const [activeNavId, setActiveNavId] = useState<VehrCaseStudyNavId | null>(null);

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
    captions: vehrDemoCaptions,
    keyboardEnabled: true,
    resetKey: "vehr-case-study-page",
    onPlayIntent: instantScrollToTop,
    pauseWhenOffscreenRef: heroCaptionRef,
    autoplay: true,
  });

  /** While smooth-scrolling from a nav click, ignore spy updates so the highlight does not thrash. */
  const navScrollLockRef = useRef<VehrCaseStudyNavId | null>(null);
  const navScrollUnlockTimerRef = useRef<number | null>(null);

  const scrollToSection = useCallback((sectionId: VehrCaseStudyNavId) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    navScrollLockRef.current = sectionId;
    setActiveNavId(sectionId);
    target.scrollIntoView({ behavior: "smooth", block: "start" });

    if (navScrollUnlockTimerRef.current != null) {
      window.clearTimeout(navScrollUnlockTimerRef.current);
    }

    const unlock = () => {
      navScrollLockRef.current = null;
      navScrollUnlockTimerRef.current = null;
    };

    const onScrollEnd = () => {
      window.removeEventListener("scrollend", onScrollEnd);
      unlock();
    };
    window.addEventListener("scrollend", onScrollEnd, { once: true });
    navScrollUnlockTimerRef.current = window.setTimeout(() => {
      window.removeEventListener("scrollend", onScrollEnd);
      unlock();
    }, 900);
  }, []);

  useEffect(() => {
    const sectionEls = vehrCaseStudyNavSections
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el != null);

    if (sectionEls.length === 0) return;

    const indexById = new Map(
      sectionEls.map((el, index) => [el.id as VehrCaseStudyNavId, index]),
    );

    let frame = 0;
    let desktop = window.matchMedia("(min-width: 768px)").matches;

    const updateActive = () => {
      frame = 0;
      if (navScrollLockRef.current) return;

      const forwardAnchor = desktop ? 48 : 120;
      const backwardAnchor = desktop ? 120 : 180;

      let candidate: VehrCaseStudyNavId | null = null;
      for (const el of sectionEls) {
        if (el.getBoundingClientRect().top <= forwardAnchor) {
          candidate = el.id as VehrCaseStudyNavId;
        } else {
          break;
        }
      }

      const doc = document.documentElement;
      const atBottom =
        window.scrollY + window.innerHeight >= doc.scrollHeight - 4;
      if (atBottom) {
        candidate = sectionEls[sectionEls.length - 1].id as VehrCaseStudyNavId;
      }

      setActiveNavId((prev) => {
        if (candidate === prev) return prev;

        const prevIndex = prev == null ? undefined : indexById.get(prev);
        const nextIndex = candidate == null ? undefined : indexById.get(candidate);
        if (prevIndex == null || nextIndex == null) return candidate;

        if (nextIndex > prevIndex) return candidate;

        const leaving = sectionEls[prevIndex];
        if (leaving.getBoundingClientRect().top > backwardAnchor) {
          return candidate;
        }
        return prev;
      });
    };

    const onScrollOrResize = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateActive);
    };

    const onResize = () => {
      desktop = window.matchMedia("(min-width: 768px)").matches;
      onScrollOrResize();
    };

    updateActive();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      if (navScrollUnlockTimerRef.current != null) {
        window.clearTimeout(navScrollUnlockTimerRef.current);
      }
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onResize);
    };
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
        <header
          ref={heroCaptionRef}
          className="flex min-h-0 flex-1 flex-col border-b border-black/10"
        >
          <h1 id={titleId} className="sr-only">
            {VEHR_CASE_STUDY_MODAL_TITLE}
          </h1>
          <div
            className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-cover bg-center px-4 py-4 md:px-0"
            style={{ backgroundImage: `url(${VEHR_HERO_BG})` }}
          >
            <div className="relative flex w-full max-w-[1480px] items-center justify-center">
              <div className="relative w-fit max-w-full overflow-hidden rounded-[12px] shadow-[0_24px_60px_-20px_rgba(15,40,80,0.35)]">
                <CaseStudyHeroVideo
                  videoRef={videoRef}
                  src={VEHR_HERO_VIDEO_SRC}
                  poster={VEHR_HERO_POSTER}
                  label="VEHR clinical timeline prototype for Jordan Reyes"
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
              playbackClient={VEHR_PLAYBACK_CLIENT}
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
              <p className={companyNameClass}>{VEHR_CASE_STUDY_MODAL_TITLE}</p>
              <p className="mt-1 font-sans text-[15px] leading-[1.4] text-black/70 md:text-[16px]">
                {VEHR_CASE_STUDY_MODAL_SUBTITLE}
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
          <nav className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto px-2 py-3">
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
          <div className="w-full px-4 pt-4 pb-6 md:pb-8">
            <VehrCaseStudyBody />
          </div>
        </div>
      </div>
    </main>
    </ZoomLightboxProvider>
  );
}
