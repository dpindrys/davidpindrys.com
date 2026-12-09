"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

import { TalkButton } from "./ContactModal";
import { companyNameClass } from "../lib/pageStyles";

const sections = [
  { id: "work", label: "Selected work" },
  { id: "services", label: "Services" },
  { id: "quotes", label: "Testimonials" },
  { id: "about", label: "About" },
  { id: "process", label: "Process" },
] as const;

type SectionId = (typeof sections)[number]["id"];

const navButtonClass =
  "w-full rounded-md px-3 py-2 text-left font-sans text-[14px] font-medium leading-snug tracking-[-0.01em] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-black/25 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F2EE]";

export default function HomeChrome({ children }: { children: ReactNode }) {
  const [activeId, setActiveId] = useState<SectionId | null>(null);
  const lockRef = useRef<SectionId | null>(null);
  const unlockTimerRef = useRef<number | null>(null);

  const scrollToSection = useCallback((sectionId: SectionId) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    lockRef.current = sectionId;
    setActiveId(sectionId);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    if (unlockTimerRef.current != null) window.clearTimeout(unlockTimerRef.current);
    const unlock = () => {
      lockRef.current = null;
      unlockTimerRef.current = null;
    };
    const onScrollEnd = () => {
      window.removeEventListener("scrollend", onScrollEnd);
      unlock();
    };
    window.addEventListener("scrollend", onScrollEnd, { once: true });
    unlockTimerRef.current = window.setTimeout(() => {
      window.removeEventListener("scrollend", onScrollEnd);
      unlock();
    }, 900);
  }, []);

  useEffect(() => {
    const sectionEls = sections
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el != null);
    if (sectionEls.length === 0) return;

    let frame = 0;
    const updateActive = () => {
      frame = 0;
      if (lockRef.current) return;
      const anchor = window.matchMedia("(min-width: 768px)").matches ? 48 : 120;
      let candidate: SectionId | null = null;
      for (const el of sectionEls) {
        if (el.getBoundingClientRect().top <= anchor) candidate = el.id as SectionId;
      }
      const doc = document.documentElement;
      if (window.scrollY + window.innerHeight >= doc.scrollHeight - 4) {
        candidate = sectionEls[sectionEls.length - 1].id as SectionId;
      }
      setActiveId(candidate);
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateActive);
    };
    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      if (unlockTimerRef.current != null) window.clearTimeout(unlockTimerRef.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const navItems = (compact: boolean) =>
    sections.map(({ id, label }) => {
      const active = activeId === id;
      return (
        <li key={id} className={compact ? "shrink-0" : undefined}>
          <button
            type="button"
            className={`${navButtonClass} ${compact ? "w-auto whitespace-nowrap" : ""} ${
              active
                ? "bg-black/[0.08] font-semibold text-black"
                : "text-black/65 hover:bg-black/[0.04] hover:text-black"
            }`}
            aria-current={active ? "location" : undefined}
            onClick={() => scrollToSection(id)}
          >
            {label}
          </button>
        </li>
      );
    });

  return (
    <div className="mx-auto flex w-full min-w-0 max-w-[1480px]">
      <div className="hidden w-[min(280px,30vw)] shrink-0 flex-col border-r border-black/10 md:flex">
        <div className="min-h-0 flex-1">
          <aside className="sticky top-0 flex max-h-dvh flex-col overflow-y-auto bg-[#F4F2EE]" aria-label="Homepage sections">
            <div className="border-b border-black/10 px-3 py-4">
              <p className={companyNameClass}>David Pindrys</p>
              <p className="mt-1 font-sans text-[15px] leading-[1.4] text-black/70 md:text-[16px]">
                Senior Product Designer
              </p>
            </div>
            <nav className="flex flex-col gap-0.5 px-2 py-3">
              <ul className="flex flex-col gap-0.5">{navItems(false)}</ul>
            </nav>
          </aside>
        </div>
        <div className="shrink-0 border-t border-black/10 bg-[#F4F2EE] p-3">
          <TalkButton variant="outline">Let&apos;s talk</TalkButton>
        </div>
      </div>
      <div className="min-w-0 flex-1">
        <div className="sticky top-0 z-30 border-b border-black/10 bg-[#F4F2EE] md:hidden">
          <div className="px-4 py-3">
            <p className={companyNameClass}>David Pindrys</p>
            <p className="mt-1 font-sans text-[15px] leading-[1.4] text-black/70">Senior Product Designer</p>
          </div>
          <nav aria-label="Homepage sections" className="px-2 pb-2">
            <ul className="flex gap-1 overflow-x-auto">{navItems(true)}</ul>
          </nav>
        </div>
        {children}
      </div>
    </div>
  );
}
