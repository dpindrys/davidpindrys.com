"use client";

import { useRef, useState } from "react";

const problemMarkers = [
  { area: "Welcome message", x: 18, y: 33 },
  { area: "Plan Overview", x: 53, y: 49 },
  { area: "ID Cards", x: 53, y: 83.5 },
  { area: "Quick Links", x: 84, y: 49 },
];

const solutionMarkers = [
  { area: "Welcome message", x: 9.4, y: 37, alignLeft: true },
  { area: "Quick Links", x: 32.8, y: 48.1 },
  { area: "Plan Overview", x: 89.1, y: 48.1 },
];

const markerClass = "absolute size-3 -translate-y-1/2 rounded-full ring-2 ring-white shadow-md opacity-0 group-hover/comparison:opacity-100 hover:scale-125 motion-safe:transition-transform md:size-4";

export default function DellPortalComparison() {
  const [before, setBefore] = useState(21.5);
  const frame = useRef<HTMLDivElement>(null);

  function drag(clientX: number) {
    const bounds = frame.current?.getBoundingClientRect();
    if (bounds?.width) {
      setBefore(Math.min(100, Math.max(0, (clientX - bounds.left) / bounds.width * 100)));
    }
  }

  return (
    <figure data-scroll-section className="mt-10 md:mt-14">
      <figcaption className="mb-3 flex justify-between text-sm font-medium">
        <span>Before</span><span>After</span>
      </figcaption>
      <div ref={frame} className="group/comparison relative isolate overflow-hidden rounded-xl border border-black/15 bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/dellchildrens/after.png" width={898} height={803} alt="Redesigned member portal home" draggable={false} className="block h-auto w-full" />
        {solutionMarkers.map(({ area, x, y, alignLeft }) => (
          <span key={area} role="img" aria-label={`Solution area: ${area}`}
            style={{ left: alignLeft ? `calc(${x}% + 2px)` : `${x}%`, top: `${y}%` }}
            className={`${markerClass} ${alignLeft ? "origin-left" : "-translate-x-1/2"} bg-green-600`}
          />
        ))}
        <div className="absolute inset-0 bg-white" style={{ clipPath: `inset(0 ${100 - before}% 0 0)` }}>
          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/dellchildrens/before.png" width={1934} height={1455} alt="Original member portal home" draggable={false} className="block h-auto w-full" />
            {problemMarkers.map(({ area, x, y }) => (
              <span key={area} role="img" aria-label={`Problem area: ${area}`}
                style={{ left: `${x}%`, top: `${y}%` }}
                className={`${markerClass} -translate-x-1/2 bg-red-600`}
              />
            ))}
          </div>
        </div>
        <div className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-black/70" style={{ left: `${before}%` }} />
        <button type="button" role="slider" aria-label="Compare member portal designs" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(before)} aria-valuetext={`${Math.round(before)} percent before`}
          style={{ left: `clamp(22px, ${before}%, calc(100% - 22px))` }}
          className="absolute top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize touch-none select-none place-items-center rounded-full border border-black/25 bg-white text-xl text-black shadow-md focus-visible:outline-2"
          onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); }}
          onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) drag(e.clientX); }}
          onKeyDown={(e) => {
            const values: Record<string, number> = { ArrowLeft: before - 5, ArrowDown: before - 5, ArrowRight: before + 5, ArrowUp: before + 5, Home: 0, End: 100 };
            if (!(e.key in values)) return;
            e.preventDefault();
            setBefore(Math.max(0, Math.min(100, values[e.key])));
          }}
        ><span aria-hidden="true">↔</span></button>
      </div>
    </figure>
  );
}
