"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";

import { companyNameClass } from "../lib/pageStyles";

type CaseStudyMobileStickyChromeProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
};

export default function CaseStudyMobileStickyChrome({
  title,
  subtitle,
  children,
}: CaseStudyMobileStickyChromeProps) {
  const router = useRouter();
  useEffect(() => {
    function navigate(event: KeyboardEvent) {
      if (event.key !== "Escape" && event.key !== "ArrowDown") return;
      if (event.defaultPrevented || event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (document.querySelector('dialog[open], [role="dialog"][aria-modal="true"]')) return;
      if (event.target instanceof HTMLElement && (event.target.isContentEditable ||
        event.target.closest('input, textarea, select, [role="slider"], [role="tablist"]'))) return;
      if (event.key === "Escape") {
        event.preventDefault();
        router.push("/#work");
        return;
      }
      const sections = Array.from(document.querySelectorAll<HTMLButtonElement>("button[data-section-shortcut]"));
      const current = sections.findIndex(button => button.getAttribute("aria-current") === "location");
      const next = sections[current + 1];
      if (next) {
        event.preventDefault();
        next.click();
      }
    }
    window.addEventListener("keydown", navigate);
    return () => window.removeEventListener("keydown", navigate);
  }, [router]);

  return (
    <>
      <Link
        href="/#work"
        aria-label="Close case study and return to Selected work"
        className="fixed top-3 right-3 z-40 grid size-8 place-items-center before:absolute before:-inset-1.5 rounded-full border border-black/15 bg-[#F4F2EE] text-black hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 18 18" fill="none">
          <path d="m4 4 10 10M14 4 4 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </Link>
      {children}
      <div className="sticky top-0 z-30 border-b border-black/10 bg-[#F4F2EE] pr-16 pl-1 py-3 md:hidden">
        <p className={companyNameClass}>{title}</p>
        <p className="mt-1 font-sans text-[15px] leading-[1.4] text-black/70">{subtitle}</p>
      </div>
    </>
  );
}
