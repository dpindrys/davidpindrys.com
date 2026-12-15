"use client";

import type { RefObject, VideoHTMLAttributes } from "react";

type CaseStudyHeroVideoProps = {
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

export default function CaseStudyHeroVideo({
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
  return (
    <div className="group relative w-auto max-w-full">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        className="block h-auto w-auto max-h-[calc(100dvh-169px)] max-w-full bg-cover bg-center object-contain md:max-h-[calc(100dvh-125px)]"
        style={{ backgroundImage: `url(${poster})` }}
        playsInline
        preload="metadata"
        aria-label={label}
        {...videoHandlers}
        onClick={onTogglePlayback}
      />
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
