"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, type ReactNode } from "react";

import { instantScrollToTop } from "../lib/instantScrollToTop";

export default function CaseStudyHeroLink({
  href,
  label,
  children,
  className,
}: {
  href: string;
  label: string;
  children: ReactNode;
  className?: string;
}) {
  const expandHero = ["/case-studies/frx", "/case-studies/visual-ehr", "/case-studies/dell-childrens"].includes(href);
  const router = useRouter();
  const linkRef = useRef<HTMLAnchorElement>(null);
  return (
    <Link
      ref={linkRef}
      href={href}
      onNavigate={(event) => {
        if (!expandHero || !document.startViewTransition ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const link = linkRef.current;
        if (!link) return;
        event.preventDefault();
        link.dataset.caseStudyTransition = "";
        document.documentElement.classList.add("case-study-transition");
        const transition = document.startViewTransition(() => new Promise<void>((resolve) => {
          const finish = () => {
            window.clearTimeout(timeout);
            window.removeEventListener("case-study-hero-ready", finish);
            resolve();
          };
          const timeout = window.setTimeout(finish, 2000);
          window.addEventListener("case-study-hero-ready", finish);
          router.push(href);
        }));
        void transition.finished.finally(() => {
          delete link.dataset.caseStudyTransition;
          document.documentElement.classList.remove("case-study-transition");
        });
      }}
      aria-label={label}
      onClick={expandHero ? undefined : instantScrollToTop}
      className={
        className ??
        "block w-full cursor-pointer rounded-[12px] outline-none focus-visible:ring-2 focus-visible:ring-black/25 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F2EE]"
      }
    >
      {children}
    </Link>
  );
}