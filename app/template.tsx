"use client";

import { instantScrollToTop } from "./lib/instantScrollToTop";
import { scrollToHomeSection } from "./lib/homeNavSections";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect } from "react";

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    function navigateSections(event: KeyboardEvent) {
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const focus = document.activeElement;
      if (focus instanceof HTMLElement && (focus.isContentEditable ||
        focus.closest('input, textarea, select, [role="slider"], [role="tablist"], [role="listbox"], video[controls]'))) return;
      if (document.querySelector('dialog[open], [aria-modal="true"], #mobile-nav')) return;

      const sections = Array.from(document.querySelectorAll<HTMLElement>(
        "[data-scroll-section], [data-frx-case-study-section], [data-vehr-case-study-section]"
      )).filter(section => section.getClientRects().length > 0);
      if (!sections.length) return;
      const distance = (section: HTMLElement) => Math.abs(section.getBoundingClientRect().top -
        (parseFloat(getComputedStyle(section).scrollMarginTop) || 0));
      const closest = sections.reduce((best, section) => distance(section) < distance(best) ? section : best);
      const target = sections[sections.indexOf(closest) + (event.key === "ArrowDown" ? 1 : -1)];
      if (!target) return;
      event.preventDefault();
      if (event.repeat) return;
      target.scrollIntoView({
        block: "start",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    }
    window.addEventListener("keydown", navigateSections);
    return () => window.removeEventListener("keydown", navigateSections);
  }, []);

  useEffect(() => {
    const previous = history.scrollRestoration;
    history.scrollRestoration = "manual";
    return () => {
      history.scrollRestoration = previous;
    };
  }, []);

  // Before paint: land at top so we never flash mid-page content on route change.
  useLayoutEffect(() => {
    if (pathname !== "/") {
      instantScrollToTop();
    }
  }, [pathname]);

  // After Next.js ScrollAndFocusHandler (layout-router) may adjust scroll/focus.
  useEffect(() => {
    if (pathname !== "/") {
      instantScrollToTop();
      const afterFrame = requestAnimationFrame(() => {
        requestAnimationFrame(instantScrollToTop);
      });
      return () => cancelAnimationFrame(afterFrame);
    }
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const runScroll = () => scrollToHomeSection();

    const frame = requestAnimationFrame(() => {
      requestAnimationFrame(runScroll);
    });
    const delayed = window.setTimeout(runScroll, 280);

    window.addEventListener("hashchange", runScroll);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(delayed);
      window.removeEventListener("hashchange", runScroll);
    };
  }, [pathname]);

  return (
    <div key={pathname} className="animate-page-fade-in">
      {children}
    </div>
  );
}