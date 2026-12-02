"use client";

import { useCallback, useEffect, useId, useState } from "react";

import { ZOOM_MODAL_MEDIA_CLASSNAME } from "../../components/zoomModalMediaClassName";

const OOUX_IMAGE_SRC = "/images/frx/ooux-explainer.webp";
const OOUX_IMAGE_ALT =
  "Diagram explaining object-oriented UX: objects, relationships, and actions";
const OOUX_LEARN_MORE_HREF = "https://ooux.com/what-is-ooux";

/**
 * Inline “object-oriented UX” control that opens an explainer image modal.
 * The modal image links out to ooux.com.
 */
export default function OouxTermLink() {
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="cursor-pointer border-0 bg-transparent p-0 font-[inherit] text-inherit underline decoration-black/35 underline-offset-[0.18em] transition-colors hover:decoration-black/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/25 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F2EE]"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        object-oriented UX
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-[100] flex min-w-0 cursor-zoom-out items-center justify-center overflow-x-hidden bg-black/80 p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          onClick={close}
        >
          <button
            type="button"
            className="absolute right-3 top-3 z-[101] rounded-lg bg-white/15 px-4 py-2 font-sans text-sm font-medium text-white hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 sm:right-6 sm:top-6"
            onClick={(e) => {
              e.stopPropagation();
              close();
            }}
          >
            Close
          </button>

          <div
            className="flex max-h-[92vh] min-w-0 max-w-full flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <p id={titleId} className="sr-only">
              Object-oriented UX explainer
            </p>
            <a
              href={OOUX_LEARN_MORE_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="block min-w-0 max-w-full outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              aria-label="Learn more about object-oriented UX on ooux.com (opens in a new tab)"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={OOUX_IMAGE_SRC}
                alt={OOUX_IMAGE_ALT}
                className={`${ZOOM_MODAL_MEDIA_CLASSNAME} cursor-pointer`}
              />
            </a>
            <a
              href={OOUX_LEARN_MORE_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-[14px] font-medium text-white underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
            >
              Learn more on ooux.com
            </a>
          </div>
        </div>
      ) : null}
    </>
  );
}
