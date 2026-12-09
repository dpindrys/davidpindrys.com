"use client";

import { useEffect, useId, useState } from "react";

import {
  useZoomLightboxItem,
  useZoomLightboxOpen,
} from "../../components/ZoomLightbox";
import { frxOutlineCardClass } from "./frxCaseStudyTypography";

const SLIDES = [
  {
    src: "/images/frx/address1.png",
    alt: "Shipping address step one in the refill workflow",
  },
  {
    src: "/images/frx/address2.png",
    alt: "Shipping address step two in the refill workflow",
  },
  {
    src: "/images/frx/address3.png",
    alt: "Shipping address step three in the refill workflow",
  },
] as const;

const cardClass = `${frxOutlineCardClass} overflow-hidden bg-white`;

const SLIDE_HOLD_MS = 2800;
const LAST_SLIDE_HOLD_MS = 4200;

function RegisteredSlide({
  src,
  alt,
  active,
}: {
  src: string;
  alt: string;
  active: boolean;
}) {
  const gallery = useZoomLightboxItem({ kind: "image", src, alt });

  return (
    <div ref={gallery.setNode} className={active ? undefined : "hidden"}>
      <button
        type="button"
        className="relative w-full min-w-0 cursor-zoom-in border-0 bg-transparent p-0 text-left outline-none focus-visible:ring-2 focus-visible:ring-black/25 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
        aria-label={`View larger: ${alt}`}
        tabIndex={active ? 0 : -1}
        onClick={() => gallery.open()}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={src}
          src={src}
          alt={active ? alt : ""}
          className="pointer-events-none block h-auto w-full rounded-md border border-black/10 motion-safe:animate-page-fade-in"
        />
      </button>
    </div>
  );
}

/**
 * One white card cycling shipping-address screens; click opens the shared
 * case-study lightbox so arrow keys can move across all figures.
 */
export default function FrxPrototypeScanGallery() {
  const labelId = useId();
  const [index, setIndex] = useState(0);
  const lightboxOpen = useZoomLightboxOpen();
  const count = SLIDES.length;

  useEffect(() => {
    if (lightboxOpen) return;

    const holdMs = index === count - 1 ? LAST_SLIDE_HOLD_MS : SLIDE_HOLD_MS;
    const timer = window.setTimeout(() => {
      setIndex((i) => (i + 1) % count);
    }, holdMs);

    return () => window.clearTimeout(timer);
  }, [index, lightboxOpen, count]);

  return (
    <div
      className={`${cardClass} flex w-full min-w-0 flex-col gap-3`}
      role="region"
      aria-labelledby={labelId}
    >
      <p
        id={labelId}
        className="font-sans text-[13px] font-medium leading-none tracking-[0.04em] text-black/70"
      >
        Shipping address screens
      </p>

      {SLIDES.map((entry, i) => (
        <RegisteredSlide
          key={entry.src}
          src={entry.src}
          alt={entry.alt}
          active={i === index}
        />
      ))}
    </div>
  );
}
