"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";

import { companyNameClass } from "../lib/pageStyles";

function ShortcutKey({ label }: { label: "SPACE" | "Esc" | "left" | "right" }) {
  const width = label === "SPACE" ? 60 : 30;
  return (
    <svg width={width} height="32" viewBox={`0 0 ${width} 32`} focusable="false">
      <rect x=".5" y="3.5" width={width - 1} height="28" rx="6" fill="currentColor" fillOpacity=".22" stroke="currentColor" />
      <rect x=".5" y=".5" width={width - 1} height="28" rx="6" fill="#F4F2EE" fillOpacity=".95" stroke="currentColor" />
      {label === "SPACE" || label === "Esc" ? (
        <text x="50%" y="18" textAnchor="middle" fontSize="10" fontWeight="700" letterSpacing="1" fill="currentColor">{label}</text>
      ) : (
        <path d="M21 14H9m5-5-5 5 5 5" transform={label === "right" ? "rotate(180 15 14)" : undefined}
          fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  );
}

type CaseStudyMobileStickyChromeProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
  videoShortcuts?: boolean;
};

export default function CaseStudyMobileStickyChrome({
  title,
  subtitle,
  children,
  videoShortcuts = false,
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
      <div className="pointer-events-none relative z-30 -mb-14 flex h-14 shrink-0 items-center px-3">
        {videoShortcuts && (
          <div aria-hidden="true" className="hidden items-center gap-1 text-black/75 md:flex [@media(pointer:coarse)]:hidden">
            <ShortcutKey label="left" />
            <ShortcutKey label="SPACE" />
            <ShortcutKey label="right" />
          </div>
        )}
      </div>
      <Link
        href="/#work"
        aria-label="Close case study and return to Selected work"
        aria-keyshortcuts="Escape"
        className="fixed top-3 right-3 z-40 inline-flex h-8 items-center justify-center rounded-lg text-black before:absolute before:-inset-1.5 focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <span aria-hidden="true" className="grid size-8 place-items-center text-2xl leading-none md:hidden [@media(pointer:coarse)]:grid">×</span>
        <span aria-hidden="true" className="hidden text-black/75 md:block [@media(pointer:coarse)]:hidden">
          <ShortcutKey label="Esc" />
        </span>
      </Link>
      {children}
      <div className="sticky top-0 z-30 border-b border-black/10 bg-[#F4F2EE] pr-16 pl-1 py-3 md:hidden">
        <p className={companyNameClass}>{title}</p>
        <p className="mt-1 font-sans text-[15px] leading-[1.4] text-black/70">{subtitle}</p>
      </div>
    </>
  );
}
