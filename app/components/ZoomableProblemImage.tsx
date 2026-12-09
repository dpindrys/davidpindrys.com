"use client";

import { useCallback, useEffect, useState } from "react";

import { useZoomLightboxItem } from "./ZoomLightbox";
import { ZOOM_MODAL_MEDIA_CLASSNAME } from "./zoomModalMediaClassName";

/**
 * Single thumbnail with zoom cursor; click opens a modal that scales media up to the
 * modal width (capped by viewport height), preserving aspect ratio.
 * Inside a {@link ZoomLightboxProvider}, arrows move through all registered figures.
 */
export default function ZoomableProblemImage({
  src,
  alt,
  zoomSrc,
  zoomAlt,
  shellClassName,
  imgClassName,
  buttonClassName = "",
  focusRingOffsetClass = "focus-visible:ring-offset-[#F4F2EE]",
  dialogLabel = "Enlarged figure",
  elevateOnHover = true,
  width,
  height,
}: {
  src: string;
  alt: string;
  /** Image shown in the zoom modal. Defaults to `src`. */
  zoomSrc?: string;
  zoomAlt?: string;
  shellClassName: string;
  imgClassName: string;
  buttonClassName?: string;
  focusRingOffsetClass?: string;
  dialogLabel?: string;
  elevateOnHover?: boolean;
  /** Intrinsic dimensions for layout stability (optional) */
  width?: number;
  height?: number;
}) {
  const enlargedSrc = zoomSrc ?? src;
  const enlargedAlt = zoomAlt ?? alt;
  const gallery = useZoomLightboxItem({
    kind: "image",
    src: enlargedSrc,
    alt: enlargedAlt,
  });
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open || gallery.enabled) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close, gallery.enabled]);

  useEffect(() => {
    if (gallery.enabled) return;
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, gallery.enabled]);

  const hoverClasses = elevateOnHover
    ? "transition-shadow duration-200 group-hover:shadow-[0_16px_48px_-20px_rgba(0,0,0,0.14),0_6px_16px_-6px_rgba(0,0,0,0.08)]"
    : "";

  return (
    <>
      <div
        ref={gallery.setNode}
        className={`group ${shellClassName} ${hoverClasses}`}
      >
        <button
          type="button"
          onClick={() => {
            if (gallery.enabled) gallery.open();
            else setOpen(true);
          }}
          className={`relative w-full cursor-zoom-in border-0 bg-transparent p-0 text-left outline-none focus-visible:ring-2 focus-visible:ring-black/25 focus-visible:ring-offset-2 ${buttonClassName} ${focusRingOffsetClass}`}
          aria-label={`View larger: ${enlargedAlt}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            className={`${imgClassName} pointer-events-none`}
          />
        </button>
      </div>

      {!gallery.enabled && open ? (
        <div
          className="fixed inset-0 z-[100] flex min-w-0 cursor-zoom-out items-center justify-center overflow-x-hidden bg-black/80 p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${dialogLabel}. Click anywhere or press Escape to close.`}
          onClick={close}
        >
          <button
            type="button"
            className="absolute right-3 top-3 z-[101] rounded-lg bg-white/15 px-4 py-2 font-sans text-sm font-medium text-white hover:bg-white/25 sm:right-6 sm:top-6"
            onClick={(e) => {
              e.stopPropagation();
              close();
            }}
          >
            Close
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={enlargedSrc}
            alt={enlargedAlt}
            className={`${ZOOM_MODAL_MEDIA_CLASSNAME} cursor-zoom-out`}
          />
        </div>
      ) : null}
    </>
  );
}
