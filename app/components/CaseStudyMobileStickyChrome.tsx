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
      if (event.key !== "Escape") return;
      if (event.defaultPrevented || event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (document.querySelector('dialog[open], [role="dialog"][aria-modal="true"]')) return;
      if (event.target instanceof HTMLElement && (event.target.isContentEditable ||
        event.target.closest('input, textarea, select, [role="slider"], [role="tablist"]'))) return;
      event.preventDefault();
      router.push("/#work");
    }
    window.addEventListener("keydown", navigate);
    return () => window.removeEventListener("keydown", navigate);
  }, [router]);

  return (
    <>
      <Link
        href="/#work"
        aria-label="Close case study and return to Selected work"
        aria-keyshortcuts="Escape"
        className="fixed top-3 right-3 z-40 inline-flex min-h-8 items-center gap-2 rounded-lg bg-[#F4F2EE] px-2.5 py-1.5 font-sans text-sm font-semibold text-black before:absolute before:-inset-1.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        Close
        <kbd aria-hidden="true" className="hidden rounded-[6px] border border-current bg-[#F4F2EE] px-1.5 py-0.5 font-sans text-[11px] font-bold leading-4 text-black/75 shadow-[0_2px_0_currentColor] md:inline-block [@media(pointer:coarse)]:hidden">
          Esc
        </kbd>
      </Link>
      {children}
      <div className="sticky top-0 z-30 border-b border-black/10 bg-[#F4F2EE] pr-16 pl-1 py-3 md:hidden">
        <p className={companyNameClass}>{title}</p>
        <p className="mt-1 font-sans text-[15px] leading-[1.4] text-black/70">{subtitle}</p>
      </div>
    </>
  );
}
