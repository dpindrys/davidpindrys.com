"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";

import {
  useZoomLightboxGroupId,
  useZoomLightboxItem,
  ZoomLightboxGroup,
} from "./ZoomLightbox";

export type ZoomableMediaItem =
  | { kind: "image"; src: string; alt: string }
  | { kind: "video"; src: string; label: string; type?: string };

const thumbButtonClass =
  "relative w-full cursor-zoom-in border-0 bg-transparent p-0 text-left outline-none focus-visible:ring-2 focus-visible:ring-black/25 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F2EE]";

function ZoomableMediaThumb({ item }: { item: ZoomableMediaItem }) {
  const gallery = useZoomLightboxItem(
    item.kind === "image"
      ? { kind: "image", src: item.src, alt: item.alt }
      : {
          kind: "video",
          src: item.src,
          alt: item.label,
          videoType: item.type,
        },
  );
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || item.kind !== "video") return;
    if (gallery.isGalleryOpen) video.pause();
    else void video.play().catch(() => {});
  }, [gallery.isGalleryOpen, item.kind]);

  return (
    <div ref={gallery.setNode} className="min-w-0 w-full">
      <button
        type="button"
        onClick={() => gallery.open()}
        className={thumbButtonClass}
        aria-label={
          item.kind === "image" ? `View larger: ${item.alt}` : item.label
        }
      >
        {item.kind === "image" ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.src}
            alt={item.alt}
            className="pointer-events-none block h-auto w-full rounded-md border-0"
          />
        ) : (
          <video
            ref={videoRef}
            className="pointer-events-none block h-auto w-full rounded-md border-0 bg-black/[0.02]"
            muted
            autoPlay
            loop
            playsInline
            preload="metadata"
            aria-hidden
          >
            <source src={item.src} type={item.type ?? "video/mp4"} />
          </video>
        )}
      </button>
    </div>
  );
}

function MaybePairGroup({ children }: { children: ReactNode }) {
  const parentGroup = useZoomLightboxGroupId();
  const autoId = useId();
  if (parentGroup) return children;
  return <ZoomLightboxGroup id={autoId}>{children}</ZoomLightboxGroup>;
}

/**
 * Side-by-side image and video thumbnails that join the shared case-study lightbox.
 * Arrows stay within the nearest section group, or within this pair if ungrouped.
 */
export default function ZoomableProblemMediaPair({
  items,
}: {
  items: readonly ZoomableMediaItem[];
  dialogLabel?: string;
}) {
  if (!items.length) return null;

  return (
    <MaybePairGroup>
      {items.map((item) => (
        <ZoomableMediaThumb
          key={item.kind === "image" ? `image:${item.src}` : `video:${item.src}`}
          item={item}
        />
      ))}
    </MaybePairGroup>
  );
}
