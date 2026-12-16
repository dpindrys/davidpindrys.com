"use client";

import ArrowKeycaps from "./ArrowKeycaps";
import { createPortal } from "react-dom";
import { useEffect, useState, type RefObject, type VideoHTMLAttributes } from "react";

type CaseStudyHeroVideoProps = {
  captionBar: HTMLDivElement | null;
  videoRef: RefObject<HTMLVideoElement | null>;
  src: string;
  /** First frame shown before iOS decodes the video. Safari leaves the element transparent until play. */
  poster: string;
  label: string;
  playing: boolean;
  onTogglePlayback: () => void;
  onSeek: (direction: -1 | 1) => void;
  canGoBack: boolean;
  canGoForward: boolean;
  videoHandlers: VideoHTMLAttributes<HTMLVideoElement>;
};

const controlClass = "pointer-events-auto grid size-14 cursor-pointer place-items-center rounded-full bg-black/75 text-white shadow-md hover:bg-black/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-default disabled:opacity-40 md:size-[72px]";

const hintDurationMs = 4000;

function ShortcutKey({ label }: { label: "SPACE" | "left" | "right" }) {
  const width = label === "SPACE" ? 60 : 30;
  return (
    <svg width={width} height="32" viewBox={`0 0 ${width} 32`} focusable="false">
      <rect x=".5" y="3.5" width={width - 1} height="28" rx="6" fill="currentColor" fillOpacity=".22" stroke="currentColor" />
      <rect x=".5" y=".5" width={width - 1} height="28" rx="6" fill="#F4F2EE" fillOpacity=".95" stroke="currentColor" />
      {label === "SPACE" ? (
        <text x="50%" y="18" textAnchor="middle" fontSize="10" fontWeight="700" letterSpacing="1" fill="currentColor">SPACE</text>
      ) : (
        <path d="M21 14H9m5-5-5 5 5 5" transform={label === "right" ? "rotate(180 15 14)" : undefined}
          fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  );
}

export default function CaseStudyHeroVideo({
  captionBar,
  videoRef,
  src,
  poster,
  label,
  playing,
  onTogglePlayback,
  onSeek,
  canGoBack,
  canGoForward,
  videoHandlers,
}: CaseStudyHeroVideoProps) {
  const [videoHovered, setVideoHovered] = useState(false);
  const [introVisible, setIntroVisible] = useState(true);
  const [scrollHintVisible, setScrollHintVisible] = useState(false);

  useEffect(() => {
    const introTimer = window.setTimeout(() => setIntroVisible(false), hintDurationMs);
    let scrollTimer: number | undefined;

    function showScrollHint() {
      setScrollHintVisible(true);
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => setScrollHintVisible(false), hintDurationMs);
    }

    window.addEventListener("scroll", showScrollHint, { passive: true });
    return () => {
      window.removeEventListener("scroll", showScrollHint);
      window.clearTimeout(introTimer);
      window.clearTimeout(scrollTimer);
    };
  }, []);

  return (
    <div className="group relative w-auto max-w-full" onPointerEnter={() => setVideoHovered(true)} onPointerLeave={() => setVideoHovered(false)}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        className="block h-auto w-auto max-h-[calc(100dvh-189px)] max-w-full bg-cover bg-center object-contain md:max-h-[calc(100dvh-145px)]"
        style={{ backgroundImage: `url(${poster})` }}
        playsInline
        preload="metadata"
        aria-label={label}
        {...videoHandlers}
        onClick={onTogglePlayback}
      />
      {captionBar && createPortal(
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-5 top-1/2 -translate-y-1/2 z-20 hidden items-center justify-between text-black/75 drop-shadow-sm md:flex [@media(hover:none)]:hidden [@media(pointer:coarse)]:hidden">
        <span className={`flex gap-1 motion-safe:transition-opacity ${introVisible || scrollHintVisible ? "opacity-100" : "opacity-0"}`}><ArrowKeycaps /></span>
        <span className={`flex gap-1 motion-safe:transition-opacity ${introVisible || videoHovered ? "opacity-100" : "opacity-0"}`}>
          <ShortcutKey label="left" />
          <ShortcutKey label="SPACE" />
          <ShortcutKey label="right" />
        </span>
      </div>, captionBar)}
      <div role="group" aria-label="Video playback" className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 focus-within:opacity-100 [@media(hover:none)]:opacity-100 motion-safe:transition-opacity">
        <button type="button" aria-label="Previous segment" disabled={!canGoBack} className={controlClass} onClick={() => onSeek(-1)}>
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-7 fill-current"><path d="M4 5h3v14H4zm15 0v14L8 12z" /></svg>
        </button>
        <button type="button" aria-label={playing ? "Pause video" : "Play video"} className={controlClass} onClick={onTogglePlayback}>
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-8 fill-current"><path d={playing ? "M5 4h5v16H5zm9 0h5v16h-5z" : "M6 3v18l15-9z"} /></svg>
        </button>
        <button type="button" aria-label="Next segment" disabled={!canGoForward} className={controlClass} onClick={() => onSeek(1)}>
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-7 fill-current"><path d="M17 5h3v14h-3zM5 5l11 7-11 7z" /></svg>
        </button>
      </div>
    </div>
  );
}
