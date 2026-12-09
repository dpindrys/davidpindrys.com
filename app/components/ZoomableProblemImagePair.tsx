"use client";

import { useId, type ReactNode } from "react";

import {
  useZoomLightboxGroupId,
  useZoomLightboxItem,
  ZoomLightboxGroup,
} from "./ZoomLightbox";

export type ZoomableProblemImageColumn = {
  src: string;
  alt: string;
  caption: ReactNode;
};

const thumbImgClass =
  "block h-auto w-full rounded-none border border-black/10 bg-white/40 shadow-[0_12px_40px_-18px_rgba(0,0,0,0.12),0_4px_12px_-4px_rgba(0,0,0,0.08)]";

function ZoomablePairThumb({
  src,
  alt,
  caption,
}: ZoomableProblemImageColumn) {
  const gallery = useZoomLightboxItem({ kind: "image", src, alt });

  return (
    <div ref={gallery.setNode} className="flex min-w-0 w-full flex-col gap-3">
      <button
        type="button"
        onClick={() => gallery.open()}
        className="relative w-full cursor-zoom-in border-0 bg-transparent p-0 text-left outline-none focus-visible:ring-2 focus-visible:ring-black/25 focus-visible:ring-offset-2 focus-visible:ring-offset-[#E8E6E1]"
        aria-label={`View larger: ${alt}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          className={`${thumbImgClass} pointer-events-none`}
        />
      </button>
      {caption}
    </div>
  );
}

/**
 * Two-column problem visuals: zoom cursor on thumbnails, click opens the shared
 * case-study lightbox. Arrows stay within the nearest section group, or this pair.
 */
export default function ZoomableProblemImagePair({
  columns,
  className,
}: {
  columns: ZoomableProblemImageColumn[];
  /** Grid wrapper classes (margins, gaps, responsive columns). */
  className?: string;
  dialogLabel?: string;
}) {
  const parentGroup = useZoomLightboxGroupId();
  const autoId = useId();

  if (!columns.length) return null;

  const grid = (
    <div className={className}>
      {columns.map((col) => (
        <ZoomablePairThumb key={col.src} {...col} />
      ))}
    </div>
  );

  if (parentGroup) return grid;
  return <ZoomLightboxGroup id={autoId}>{grid}</ZoomLightboxGroup>;
}
