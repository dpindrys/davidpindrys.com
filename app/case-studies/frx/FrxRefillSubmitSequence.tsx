"use client";

import { useEffect, useRef } from "react";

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
      aria-label="The nurse changes the shipping address from Florida to the patient’s home in Massachusetts, saves it, submits the refill, and acknowledges the expired-prescription warning. The confirmation shows when the order will process."
    >
      <div className="frx-refill-stage relative w-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/frx/refillsuccess.png"
          alt=""
          width={1156}
          height={1536}
          className="pointer-events-none absolute inset-x-0 top-0 h-auto w-full"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/frx/anim1.png"
          alt=""
          width={1156}
          height={1964}
          className="frx-refill-initial pointer-events-none absolute inset-x-0 top-0 h-auto w-full"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/frx/3.png"
          alt=""
          width={1156}
          height={1942}
          className="frx-refill-panel pointer-events-none absolute inset-x-0 top-0 h-auto w-full"
        />
        <div className="frx-refill-scrim pointer-events-none absolute inset-0 bg-black/35" />
      </div>
      {["FL", "MA"].map((state) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={state}
          src={`/images/frx/address${state}.png`}
          alt=""
          width={804}
          height={474}
          className={`frx-address-dialog frx-address-${state} pointer-events-none absolute left-1/2 z-10 h-auto -translate-x-1/2`}
        />
      ))}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/frx/expiredmodal.png"
        alt=""
        width={646}
        height={343}
        className="frx-refill-modal pointer-events-none absolute left-1/2 z-10 h-auto -translate-x-1/2"
      />
      <span
        aria-hidden
        className="frx-refill-cursor pointer-events-none absolute z-20 h-11 w-11 rounded-full bg-black/30 ring-2 ring-white/80"
      />
    </div>
  );
}
