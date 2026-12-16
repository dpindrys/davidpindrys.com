import { useEffect, useState } from "react";

export function useCaseStudySectionNav(sections: readonly { id: string }[]) {
  const [activeNavId, setActiveNavId] = useState<string | null>(null);

  useEffect(() => {
    const targets = sections.map(({ id }) => document.getElementById(id))
      .filter((target): target is HTMLElement => target !== null);
    let frame = 0;

    function update() {
      frame = 0;
      const readingLine = window.innerHeight / 3;
      let current: string | null = null;
      let latestTop = -Infinity;
      for (const target of targets) {
        const bounds = target.getBoundingClientRect();
        if (bounds.height && bounds.top <= readingLine && bounds.top > latestTop) {
          current = target.id;
          latestTop = bounds.top;
        }
      }
      setActiveNavId(current);
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const observer = new ResizeObserver(scheduleUpdate);
    for (const target of targets) observer.observe(target);
    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [sections]);

  function scrollToSection(id: string) {
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      block: "start",
    });
  }

  return { activeNavId, scrollToSection };
}
