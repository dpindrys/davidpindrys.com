"use client";

import { usePathname } from "next/navigation";
import { TalkButton } from "./ContactModal";
import LinkedInButton from "./LinkedInButton";
import { heroBandClass } from "../lib/heroBand";
import { bodyClass, columnClass, sideLeadClass } from "../lib/pageStyles";

const linkClass = "font-sans text-[13px] text-black/80 transition-colors hover:text-black";

export default function Footer() {
  const linkBase = usePathname() === "/" ? "" : "/";

  return (
    <footer data-scroll-section className={`w-full px-6 md:px-10 ${heroBandClass}`}>
      <div className={`${columnClass} pt-10 md:pt-14`}>
        <section id="contact" aria-labelledby="contact-title" className="scroll-mt-8">
          <h2 id="contact-title" className={sideLeadClass}>
            Let’s work together.
          </h2>
          <p className={`mt-6 max-w-[36rem] ${bodyClass}`}>
            I’m open to opportunities in healthcare product design, UX research, and human
            factors engineering.
          </p>
          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 md:mt-10">
            <TalkButton>Let’s connect</TalkButton>
            <LinkedInButton />
          </div>
        </section>
        <div className="mt-14 flex flex-col gap-4 border-t border-black/10 py-8 md:mt-16 md:flex-row md:items-center md:justify-between">
          <p className="font-sans text-[13px] text-black/80">
            © 2026 David Pindrys · Boston, USA
          </p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
            <a href={`${linkBase}#work`} className={linkClass}>
              Work
            </a>
            <a href={`${linkBase}#services`} className={linkClass}>
              Services
            </a>
            <a href={`${linkBase}#about`} className={linkClass}>
              About
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
