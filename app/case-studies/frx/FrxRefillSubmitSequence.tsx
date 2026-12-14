"use client";

import { useEffect, useRef } from "react";

/**
 * Looped refill demo: the highlight taps Refill, scans the form, taps Submit, the expired
 * prescription dialog stays up, then the highlight taps Confirm and the panel
 * cuts to the scheduled refill. Playback starts when the figure scrolls into view.
 * Timing lives in globals.css (.frx-refill-*).
 */
export default function FrxRefillSubmitSequence() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        node.dataset.playing = "true";
        observer.disconnect();
      },
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={rootRef}
      className="frx-refill-root relative w-full"
      data-playing="false"
      role="img"
      aria-label="From prescription details, a highlight taps Refill in the top right, moves across the request form and taps Submit. An expired-prescription dialog stays open, then the highlight taps Confirm and the refill is scheduled."
    >
      <div className="frx-refill-stage relative w-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/frx/scriptdetails.png"
          alt=""
          width={578}
          height={603}
          className="pointer-events-none absolute inset-x-0 top-0 h-auto w-full"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/frx/refillpanel.png"
          alt=""
          width={1156}
          height={1942}
          className="frx-refill-panel pointer-events-none absolute inset-x-0 top-0 h-auto w-full"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/frx/refillsuccess.png"
          alt=""
          width={1156}
          height={1536}
          className="frx-refill-success pointer-events-none absolute inset-x-0 top-0 h-auto w-full"
        />
        <div className="frx-refill-scrim pointer-events-none absolute inset-0 bg-black/35" />
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/frx/expiredmodal.png"
        alt=""
        width={646}
        height={343}
        className="frx-refill-modal pointer-events-none absolute left-1/2 z-10 w-[108%] max-w-none -translate-x-1/2"
      />
      <span
        aria-hidden
        className="frx-refill-cursor pointer-events-none absolute z-20 h-11 w-11 rounded-full bg-black/30 ring-2 ring-white/80"
      />
    </div>
  );
}
