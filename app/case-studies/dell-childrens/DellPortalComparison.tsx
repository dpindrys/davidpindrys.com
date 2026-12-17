"use client";

import { useId, useRef, useState } from "react";

// Coordinates use each screenshot’s original proportions.
const markers = [
  { side: "Before", area: "Welcome message", x: 18, y: 33, note: "The greeting names the health plan. It gives a returning family little direction about what to do next." },
  { side: "Before", area: "Plan Overview", x: 53, y: 49, note: "This card lists enrollment details. To find a card or care team for someone on the plan, the member has to look elsewhere." },
  { side: "Before", area: "ID Cards", x: 53, y: 83.5, note: "“View and print ID cards” sits in a separate card below the list of covered members. The link doesn’t identify whose card will open." },
  { side: "Before", area: "Quick Links", x: 84, y: 49, note: "Finding a doctor, contacting Member Services, and visiting the previous portal all have the same visual weight in this list." },
  { side: "After", area: "Welcome message", x: 9.4, y: 37, alignLeft: true, note: "The greeting uses the signed-in member’s name, so a parent can see whose account they’re using." },
  { side: "After", area: "Quick Links", x: 32.8, y: 48.1, note: "Common tasks now sit on the left. A member who wants to find a doctor can start here without reading through the plan details." },
  { side: "After", area: "Plan Overview", x: 89.1, y: 48.1, note: "Each covered member’s name now sits above their ID card, handbook, and care team. A parent can go straight to the right child’s information." },
] as const;

export default function DellPortalComparison() {
  const [before, setBefore] = useState(21.5);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const noteId = useId();
  const frame = useRef<HTMLDivElement>(null);

  function stepNote(direction: number) {
    if (openIndex === null) return;
    const next = (openIndex + direction + markers.length) % markers.length;
    const marker = markers[next];
    setBefore(marker.side === "Before" ? Math.max(before, marker.x + 4) : Math.min(before, marker.x - 4));
    setOpenIndex(next);
    requestAnimationFrame(() => frame.current?.querySelector<HTMLButtonElement>(`[data-marker="${next}"]`)?.focus({ preventScroll: true }));
  }

  function drag(clientX: number) {
    const bounds = frame.current?.getBoundingClientRect();
    if (bounds?.width) {
      setOpenIndex(null);
      setBefore(Math.min(100, Math.max(0, (clientX - bounds.left) / bounds.width * 100)));
    }
  }

  return (
    <figure
      onKeyDown={event => {
        if (openIndex === null || event.defaultPrevented) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          event.stopPropagation();
          stepNote(event.key === "ArrowLeft" ? -1 : 1);
          return;
        }
        if (event.key !== "Escape") return;
        frame.current?.querySelector<HTMLButtonElement>(`[data-marker="${openIndex}"]`)?.focus({ preventScroll: true });
        event.preventDefault();
        event.stopPropagation();
        setOpenIndex(null);
      }}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpenIndex(null); }} data-scroll-section className="mt-10 md:mt-14">
      <figcaption className="mb-3 flex justify-between text-sm font-medium">
        <span>Before</span><span>After</span>
      </figcaption>
      <div ref={frame} className="group/comparison relative isolate overflow-hidden rounded-xl border border-black/15 bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/dellchildrens/after.png" width={898} height={803} alt="Redesigned member portal home" draggable={false} className="block h-auto w-full" />
        <div className="absolute inset-0 bg-white" style={{ clipPath: `inset(0 ${100 - before}% 0 0)` }}>
          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/dellchildrens/before.png" width={1934} height={1455} alt="Original member portal home" draggable={false} className="block h-auto w-full" />
          </div>
        </div>
        {markers.map((marker, index) => {
          const original = marker.side === "Before";
          if (original ? marker.x >= before : marker.x <= before) return null;
          const top = original ? marker.y * (1455 / 1934) / (803 / 898) : marker.y;
          const open = openIndex === index;
          return (
            <div key={index}>
              <button
                type="button"
                aria-label={`${marker.side}: ${marker.area}`}
                data-marker={index}
                aria-expanded={open}
                aria-controls={open ? noteId : undefined}
                onClick={() => setOpenIndex(open ? null : index)}
                style={{ left: `${marker.x}%`, top: `${top}%` }}
                className={`absolute size-3 -translate-y-1/2 cursor-pointer rounded-full ring-2 ring-white shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 md:size-4
                  ${"alignLeft" in marker ? "ml-0.5" : "-translate-x-1/2"}
                  ${original ? "bg-red-600" : "bg-green-600"}
                  ${open ? "opacity-100" : "opacity-0 group-hover/comparison:opacity-100 group-focus-within/comparison:opacity-100 [@media(hover:none)]:opacity-100"}`}
              />
              {open && (
                <div id={noteId} style={{ left: `clamp(8px, calc(${marker.x}% - 8rem), calc(100% - min(16rem, 95%) - 8px))`, top: `${top}%` }}
                  className={`absolute z-20 w-64 max-w-[95%] rounded-lg border border-black/15 bg-white p-3 text-sm shadow-md ${top > 55 ? "-translate-y-full -mt-4" : "mt-4"}`}>
                  <strong>{marker.side} · {marker.area}</strong>
                  <p className="mt-1">{marker.note}</p>
                  <div className="mt-3 flex justify-end gap-2">
                    {([-1, 1] as const).map(direction => (
                      <button key={direction} type="button"
                        aria-label={direction < 0 ? "Previous annotation" : "Next annotation"}
                        aria-keyshortcuts={direction < 0 ? "ArrowLeft" : "ArrowRight"}
                        onClick={() => stepNote(direction)}
                        className="grid size-8 cursor-pointer place-items-center rounded-md border border-black/40 bg-[#F4F2EE] text-base shadow-[0_2px_0_#aaa] focus-visible:outline-2">
                        {direction < 0 ? "←" : "→"}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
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
            setOpenIndex(null);
            setBefore(Math.max(0, Math.min(100, values[e.key])));
          }}
        ><span aria-hidden="true">↔</span></button>
      </div>
    </figure>
  );
}
